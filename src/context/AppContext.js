'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiRequest } from '@/lib/apiClient';

const AppContext = createContext(null);
const LAST_ORDER_KEY = 'dudhghar_last_order_v1';

function buildInitials(name) {
  return (name || 'DG')
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function formatUser(u) {
  if (!u) return null;
  const memberSince = u.createdAt
    ? new Date(u.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
    : 'December 2026';
  return {
    ...u,
    memberSince,
    avatarInitials: buildInitials(u.name),
  };
}

function normalizeOrder(o) {
  if (!o) return null;
  const statusMap = {
    CONFIRMED: 'Confirmed',
    OUT_FOR_DELIVERY: 'Out for Delivery',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled',
  };
  const paymentMap = {
    COD: 'Cash on Delivery',
    UPI: 'UPI',
    ONLINE: 'Online Payment',
  };
  return {
    id: o.orderNumber || o.id,
    dbId: o.id,
    date: o.createdAt ? String(o.createdAt).split('T')[0] : '',
    status: statusMap[o.status] || o.status,
    paymentMethod: paymentMap[o.paymentMethod] || o.paymentMethod,
    deliverySlot: o.deliverySlot,
    estimatedDelivery: o.estimatedDelivery
      ? String(o.estimatedDelivery).split('T')[0]
      : '',
    subtotal: o.subtotal,
    deliveryFee: o.deliveryFee,
    discount: o.discount,
    total: o.total,
    address: o.deliveryAddress,
    items: (o.items || []).map((i) => ({
      id: i.productId || i.id,
      name: i.productName,
      size: i.size,
      quantity: i.quantity,
      price: i.unitPrice,
      image: i.image,
    })),
  };
}

function normalizeSubscription(s) {
  if (!s) return null;
  const statusMap = {
    ACTIVE: 'Active',
    PAUSED: 'Paused',
    CANCELLED: 'Cancelled',
  };
  const freqMap = {
    DAILY: 'Daily',
    WEEKLY: 'Weekly',
    MONTHLY: 'Monthly',
  };
  return {
    id: s.subscriptionNumber || s.id,
    dbId: s.id,
    planId: s.planId,
    planName: s.planName,
    product: s.productName,
    quantity: s.quantity,
    frequency: freqMap[s.frequency] || s.frequency,
    startDate: s.startDate ? String(s.startDate).split('T')[0] : '',
    timeSlot: s.timeSlot,
    price: s.price,
    status: statusMap[s.status] || s.status,
    nextDelivery:
      s.status === 'PAUSED'
        ? 'Paused until resumed'
        : s.status === 'CANCELLED'
        ? 'Cancelled'
        : s.nextDelivery
        ? String(s.nextDelivery).split('T')[0]
        : '',
  };
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), 3400);
    },
    [removeToast]
  );

  const loadAccountData = useCallback(async () => {
    try {
      const meRes = await apiRequest('/api/v1/auth/me');
      if (!meRes.data?.user) {
        setUser(null);
        setIsLoggedIn(false);
        setAddresses([]);
        setOrders([]);
        setSubscriptions([]);
        return;
      }

      const formattedUser = formatUser(meRes.data.user);
      setUser(formattedUser);
      setIsLoggedIn(true);

      const [addrRes, orderRes, subRes] = await Promise.all([
        apiRequest('/api/v1/addresses').catch(() => ({ data: { addresses: [] } })),
        apiRequest('/api/v1/orders').catch(() => ({ data: { orders: [] } })),
        apiRequest('/api/v1/subscriptions').catch(() => ({ data: { subscriptions: [] } })),
      ]);

      setAddresses(addrRes.data?.addresses || []);
      setOrders((orderRes.data?.orders || []).map(normalizeOrder));
      setSubscriptions((subRes.data?.subscriptions || []).map(normalizeSubscription));
    } catch {
      setUser(null);
      setIsLoggedIn(false);
      setAddresses([]);
      setOrders([]);
      setSubscriptions([]);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    try {
      const rawLast = localStorage.getItem(LAST_ORDER_KEY);
      if (rawLast) setLastOrder(JSON.parse(rawLast));
    } catch {
      // Ignore malformed storage
    }
    loadAccountData();
  }, [loadAccountData]);

  const login = useCallback(
    async ({ email, password }) => {
      try {
        const res = await apiRequest('/api/v1/auth/login', {
          method: 'POST',
          body: { email, password },
        });
        setUser(formatUser(res.data.user));
        setIsLoggedIn(true);
        await loadAccountData();
        showToast('Welcome back to DudhGhar!');
        return { success: true, user: res.data.user };
      } catch (err) {
        showToast(err.message, 'error');
        return { success: false, message: err.message, errors: err.errors };
      }
    },
    [loadAccountData, showToast]
  );

  const register = useCallback(
    async ({ name, email, phone, password }) => {
      try {
        const res = await apiRequest('/api/v1/auth/register', {
          method: 'POST',
          body: { name, email, phone, password },
        });
        setUser(formatUser(res.data.user));
        setIsLoggedIn(true);
        await loadAccountData();
        showToast(`Account created! Welcome, ${res.data.user.name}.`);
        return { success: true, user: res.data.user };
      } catch (err) {
        showToast(err.message, 'error');
        return { success: false, message: err.message, errors: err.errors };
      }
    },
    [loadAccountData, showToast]
  );

  const logout = useCallback(async () => {
    try {
      await apiRequest('/api/v1/auth/logout', { method: 'POST' });
    } catch {
      // Ignore logout network error
    }
    setUser(null);
    setIsLoggedIn(false);
    setAddresses([]);
    setOrders([]);
    setSubscriptions([]);
    showToast('You have been signed out.', 'info');
  }, [showToast]);

  const updateProfile = useCallback(
    async (updates) => {
      try {
        const res = await apiRequest('/api/v1/users/profile', {
          method: 'PATCH',
          body: updates,
        });
        setUser(formatUser(res.data.user));
        showToast('Profile details updated successfully.');
        return { success: true };
      } catch (err) {
        showToast(err.message, 'error');
        return { success: false, message: err.message };
      }
    },
    [showToast]
  );

  const addAddress = useCallback(
    async (address) => {
      try {
        await apiRequest('/api/v1/addresses', { method: 'POST', body: address });
        const addrRes = await apiRequest('/api/v1/addresses');
        setAddresses(addrRes.data?.addresses || []);
        showToast('New delivery address saved.');
        return { success: true };
      } catch (err) {
        showToast(err.message, 'error');
        return { success: false };
      }
    },
    [showToast]
  );

  const updateAddress = useCallback(
    async (id, updates) => {
      try {
        await apiRequest(`/api/v1/addresses/${id}`, { method: 'PATCH', body: updates });
        const addrRes = await apiRequest('/api/v1/addresses');
        setAddresses(addrRes.data?.addresses || []);
        showToast('Address updated.');
        return { success: true };
      } catch (err) {
        showToast(err.message, 'error');
        return { success: false };
      }
    },
    [showToast]
  );

  const deleteAddress = useCallback(
    async (id) => {
      try {
        await apiRequest(`/api/v1/addresses/${id}`, { method: 'DELETE' });
        const addrRes = await apiRequest('/api/v1/addresses');
        setAddresses(addrRes.data?.addresses || []);
        showToast('Address removed.', 'info');
        return { success: true };
      } catch (err) {
        showToast(err.message, 'error');
        return { success: false };
      }
    },
    [showToast]
  );

  const setDefaultAddress = useCallback(
    async (id) => {
      try {
        await apiRequest(`/api/v1/addresses/${id}`, {
          method: 'PATCH',
          body: { isDefault: true },
        });
        const addrRes = await apiRequest('/api/v1/addresses');
        setAddresses(addrRes.data?.addresses || []);
        showToast('Default delivery address updated.');
      } catch (err) {
        showToast(err.message, 'error');
      }
    },
    [showToast]
  );

  const placeOrder = useCallback(
    async (orderPayload) => {
      try {
        const res = await apiRequest('/api/v1/orders', {
          method: 'POST',
          body: orderPayload,
        });
        const normalized = normalizeOrder(res.data.order);
        setLastOrder(normalized);
        try {
          localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(normalized));
        } catch {
          // Ignore storage error
        }
        if (isLoggedIn) {
          setOrders((prev) => [normalized, ...prev]);
        }
        showToast(`Order ${normalized.id} placed successfully!`);
        return normalized;
      } catch (err) {
        showToast(err.message, 'error');
        return null;
      }
    },
    [isLoggedIn, showToast]
  );

  const addSubscription = useCallback(
    async (subPayload) => {
      try {
        const res = await apiRequest('/api/v1/subscriptions', {
          method: 'POST',
          body: subPayload,
        });
        const normalized = normalizeSubscription(res.data.subscription);
        setSubscriptions((prev) => [normalized, ...prev]);
        showToast(`${normalized.planName} activated!`);
        return normalized;
      } catch (err) {
        showToast(err.message, 'error');
        return null;
      }
    },
    [showToast]
  );

  const toggleSubscriptionStatus = useCallback(
    async (id) => {
      const target = subscriptions.find((s) => s.id === id || s.dbId === id);
      if (!target || target.status === 'Cancelled') return;
      const action = target.status === 'Active' ? 'PAUSE' : 'RESUME';

      try {
        const res = await apiRequest(`/api/v1/subscriptions/${target.dbId || target.id}`, {
          method: 'PATCH',
          body: { action },
        });
        const updated = normalizeSubscription(res.data.subscription);
        setSubscriptions((prev) =>
          prev.map((s) => (s.id === target.id ? updated : s))
        );
        showToast(
          updated.status === 'Paused'
            ? `${updated.planName} paused. No deliveries until resumed.`
            : `${updated.planName} resumed! Fresh deliveries back on track.`,
          updated.status === 'Paused' ? 'info' : 'success'
        );
      } catch (err) {
        showToast(err.message, 'error');
      }
    },
    [subscriptions, showToast]
  );

  const cancelSubscription = useCallback(
    async (id) => {
      const target = subscriptions.find((s) => s.id === id || s.dbId === id);
      if (!target) return;

      try {
        const res = await apiRequest(`/api/v1/subscriptions/${target.dbId || target.id}`, {
          method: 'PATCH',
          body: { action: 'CANCEL' },
        });
        const updated = normalizeSubscription(res.data.subscription);
        setSubscriptions((prev) =>
          prev.map((s) => (s.id === target.id ? updated : s))
        );
        showToast('Subscription cancelled.', 'info');
      } catch (err) {
        showToast(err.message, 'error');
      }
    },
    [subscriptions, showToast]
  );

  return (
    <AppContext.Provider
      value={{
        user: user || {
          name: 'Guest User',
          email: '',
          phone: '',
          memberSince: '',
          avatarInitials: 'DG',
        },
        isLoggedIn,
        addresses,
        orders,
        subscriptions,
        lastOrder,
        toasts,
        hydrated,
        showToast,
        removeToast,
        updateProfile,
        login,
        register,
        logout,
        mockLogin: login,
        mockRegister: register,
        mockLogout: logout,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        placeOrder,
        addSubscription,
        toggleSubscriptionStatus,
        cancelSubscription,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
