"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  LayoutDashboard, ShoppingBag, Package, Boxes, Settings, TrendingUp,
  Search, Bell, Menu, X, ChevronDown, ArrowUpRight, ArrowDownRight,
  Clock3, IndianRupee, Plus,
  SlidersHorizontal, Download, Pencil, Trash2, Check,
  AlertTriangle, RotateCcw, Eye,
} from "lucide-react";

type Section = "Dashboard" | "Orders" | "Grocery Kits" | "Products" | "Analytics" | "Settings";
type OrderStatus = "Pending" | "Approved" | "Packed" | "Out for delivery" | "Delivered" | "Rejected";

type Order = {
  id: string;
  customer: string;
  phone: string;
  items: string;
  amount: number;
  status: OrderStatus;
  date: string;
};

type Kit = {
  id: string;
  name: string;
  price: number;
  items: number;
  status: "Active" | "Inactive";
};

type Product = {
  id: string;
  name: string;
  category: string;
  stock: "In stock" | "Low stock" | "Out of stock";
  price: string;
};

type Notice = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
};

type StoreSettings = {
  storeName: string;
  location: string;
  whatsapp: string;
  deliveryArea: string;
  freeDeliveryKm: string;
  paymentMethods: string;
};

const initialOrders: Order[] = [
  { id: "RMM-1048", customer: "Amit Sharma", phone: "98XXXXXX21", items: "Family Grocery Kit", amount: 1175, status: "Pending", date: "Today, 10:42 AM" },
  { id: "RMM-1047", customer: "Priya Gupta", phone: "97XXXXXX45", items: "Budget Grocery Kit", amount: 1100, status: "Approved", date: "Today, 09:18 AM" },
  { id: "RMM-1046", customer: "Rahul Patel", phone: "99XXXXXX12", items: "2 Grocery Kits", amount: 2275, status: "Delivered", date: "Yesterday" },
  { id: "RMM-1045", customer: "Neha Singh", phone: "96XXXXXX83", items: "Budget Grocery Kit", amount: 1100, status: "Rejected", date: "Yesterday" },
];

const initialKits: Kit[] = [
  { id: "budget-kit", name: "Budget Grocery Kit", price: 1100, items: 13, status: "Active" },
  { id: "family-kit", name: "Family Grocery Kit", price: 1175, items: 13, status: "Active" },
];

const initialProducts: Product[] = [
  { id: "mustard-oil", name: "Mustard Oil", category: "Edible Oil", stock: "In stock", price: "" },
  { id: "broken-rice", name: "Kanki / Broken Rice", category: "Grains", stock: "In stock", price: "" },
  { id: "arhar-dal", name: "Arhar / Toor Dal", category: "Pulses", stock: "Low stock", price: "" },
  { id: "tata-salt", name: "Tata Salt", category: "Essentials", stock: "In stock", price: "" },
];

const initialNotices: Notice[] = [
  { id: "notice-1", title: "New order received", message: "Order RMM-1048 is waiting for approval.", time: "Today", read: false },
  { id: "notice-2", title: "Inventory reminder", message: "Arhar / Toor Dal has low stock status.", time: "Today", read: false },
  { id: "notice-3", title: "Admin preview active", message: "Changes are saved in this browser only.", time: "Today", read: true },
];

const defaultSettings: StoreSettings = {
  storeName: "Rashid Mega Mart",
  location: "Ghoghar, Rewa, Madhya Pradesh",
  whatsapp: "+91 89625 31603",
  deliveryArea: "Rewa and nearby areas",
  freeDeliveryKm: "5",
  paymentMethods: "Cash on Delivery and UPI on delivery",
};

const navigation = [
  { label: "Dashboard" as Section, icon: LayoutDashboard },
  { label: "Orders" as Section, icon: ShoppingBag },
  { label: "Grocery Kits" as Section, icon: Package },
  { label: "Products" as Section, icon: Boxes },
  { label: "Analytics" as Section, icon: TrendingUp },
];

const formatPrice = (value: number) =>
  `â‚¹${value.toLocaleString("en-IN")}`;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function Status({ value }: { value: string }) {
  const styles: Record<string, string> = {
    Pending: "bg-amber-50 text-amber-700",
    Approved: "bg-blue-50 text-blue-700",
    Packed: "bg-violet-50 text-violet-700",
    "Out for delivery": "bg-cyan-50 text-cyan-700",
    Delivered: "bg-emerald-50 text-emerald-700",
    Rejected: "bg-red-50 text-red-700",
    Active: "bg-emerald-50 text-emerald-700",
    Inactive: "bg-stone-100 text-stone-600",
    "In stock": "bg-emerald-50 text-emerald-700",
    "Low stock": "bg-amber-50 text-amber-700",
    "Out of stock": "bg-red-50 text-red-700",
  };

  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold ${styles[value] ?? "bg-stone-100 text-stone-600"}`}>
      {value}
    </span>
  );
}

function MetricCard({
  title, value, change, icon: Icon, positive = true,
}: {
  title: string;
  value: string;
  change: string;
  icon: typeof ShoppingBag;
  positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#EAE4D9] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[#77736D]">{title}</span>
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#F7F3E9] text-[#168447]">
          <Icon size={19} />
        </span>
      </div>
      <p className="mt-4 text-2xl font-extrabold tracking-tight text-[#202124]">{value}</p>
      <div className={`mt-2 flex items-center gap-1 text-xs font-bold ${positive ? "text-[#168447]" : "text-amber-700"}`}>
        {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
  );
}

function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h3 className="font-extrabold text-[#202124]">{title}</h3>
      <p className="mt-1 text-xs text-[#96918A]">{description}</p>
    </div>
  );
}

export default function AdminPage() {
  const [active, setActive] = useState<Section>("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [orderFilter, setOrderFilter] = useState("All");
  const [orderRecords, setOrderRecords] = useState<Order[]>(initialOrders);
  const [kitRecords, setKitRecords] = useState<Kit[]>(initialKits);
  const [productRecords, setProductRecords] = useState<Product[]>(initialProducts);
  const [notifications, setNotifications] = useState<Notice[]>(initialNotices);
  const [settings, setSettings] = useState<StoreSettings>(defaultSettings);
  const [ready, setReady] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState("");
  const [settingsError, setSettingsError] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setOrderRecords(readStorage("rmm-admin-orders", initialOrders));
      setKitRecords(readStorage("rmm-admin-kits", initialKits));
      setProductRecords(readStorage("rmm-admin-products", initialProducts));
      setNotifications(readStorage("rmm-admin-notifications", initialNotices));
      setSettings(readStorage("rmm-admin-settings", defaultSettings));
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("rmm-admin-orders", JSON.stringify(orderRecords));
    localStorage.setItem("rmm-admin-kits", JSON.stringify(kitRecords));
    localStorage.setItem("rmm-admin-products", JSON.stringify(productRecords));
    localStorage.setItem("rmm-admin-notifications", JSON.stringify(notifications));
    localStorage.setItem("rmm-admin-settings", JSON.stringify(settings));
  }, [ready, orderRecords, kitRecords, productRecords, notifications, settings]);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orderRecords.filter((order) => {
      const matchesSearch = `${order.id} ${order.customer} ${order.phone} ${order.items}`.toLowerCase().includes(query);
      const matchesStatus = orderFilter === "All" || order.status === orderFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, orderFilter, orderRecords]);

  const pendingCount = orderRecords.filter((order) => order.status === "Pending").length;
  const unreadCount = notifications.filter((notice) => !notice.read).length;
  const revenue = orderRecords
    .filter((order) => order.status !== "Rejected")
    .reduce((sum, order) => sum + order.amount, 0);
  const activeProducts = productRecords.filter((product) => product.stock !== "Out of stock").length;

  function addNotification(title: string, message: string) {
    setNotifications((previous) => [
      { id: `notice-${Date.now()}`, title, message, time: "Just now", read: false },
      ...previous,
    ]);
  }

  function updateOrderStatus(id: string, status: OrderStatus) {
    const order = orderRecords.find((item) => item.id === id);
    setOrderRecords((previous) => previous.map((item) => item.id === id ? { ...item, status } : item));
    if (order) addNotification("Order status updated", `${id} changed to ${status}.`);
  }

  function navigate(section: Section) {
    setActive(section);
    setMobileOpen(false);
    setSearch("");
    setOrderFilter("All");
    setNoticeOpen(false);
  }

  function exportOrders() {
    const headers = ["Order ID", "Customer", "Phone", "Items", "Amount", "Status", "Date"];
    const rows = filteredOrders.map((order) => [
      order.id, order.customer, order.phone, order.items, order.amount, order.status, order.date,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rashid-mega-mart-orders.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function addKit() {
    const name = window.prompt("Enter grocery kit name:");
    if (!name?.trim()) return;
    const priceInput = window.prompt("Enter kit price in rupees (0 if not confirmed):", "0");
    if (priceInput === null) return;
    const price = Number(priceInput);
    if (!Number.isFinite(price) || price < 0) {
      window.alert("Please enter a valid price.");
      return;
    }
    const itemInput = window.prompt("Number of included items:", "0");
    if (itemInput === null) return;
    const items = Number(itemInput);
    if (!Number.isInteger(items) || items < 0) {
      window.alert("Please enter a valid item count.");
      return;
    }
    const kit: Kit = {
      id: `kit-${Date.now()}`,
      name: name.trim(),
      price,
      items,
      status: "Active",
    };
    setKitRecords((previous) => [...previous, kit]);
    addNotification("Grocery kit added", `${kit.name} was added to the preview catalog.`);
  }

  function editKit(kit: Kit) {
    const name = window.prompt("Edit kit name:", kit.name);
    if (!name?.trim()) return;
    const priceInput = window.prompt("Edit price in rupees:", String(kit.price));
    if (priceInput === null) return;
    const price = Number(priceInput);
    if (!Number.isFinite(price) || price < 0) {
      window.alert("Please enter a valid price.");
      return;
    }
    const itemInput = window.prompt("Edit included item count:", String(kit.items));
    if (itemInput === null) return;
    const items = Number(itemInput);
    if (!Number.isInteger(items) || items < 0) {
      window.alert("Please enter a valid item count.");
      return;
    }
    setKitRecords((previous) => previous.map((item) =>
      item.id === kit.id ? { ...item, name: name.trim(), price, items } : item
    ));
  }

  function addProduct() {
    const name = window.prompt("Enter product name:");
    if (!name?.trim()) return;
    const category = window.prompt("Enter product category:", "Essentials");
    if (!category?.trim()) return;
    const price = window.prompt("Enter price (leave blank if not confirmed):", "");
    if (price === null) return;
    const stock = window.prompt("Enter stock status: In stock, Low stock, or Out of stock", "In stock");
    if (!stock) return;
    if (!["In stock", "Low stock", "Out of stock"].includes(stock)) {
      window.alert("Use exactly: In stock, Low stock, or Out of stock.");
      return;
    }
    const product: Product = {
      id: `product-${Date.now()}`,
      name: name.trim(),
      category: category.trim(),
      price: price.trim(),
      stock: stock as Product["stock"],
    };
    setProductRecords((previous) => [...previous, product]);
    addNotification("Product added", `${product.name} was added to the preview inventory.`);
  }

  function editProduct(product: Product) {
    const name = window.prompt("Edit product name:", product.name);
    if (!name?.trim()) return;
    const category = window.prompt("Edit category:", product.category);
    if (!category?.trim()) return;
    const price = window.prompt("Edit price (blank if not confirmed):", product.price);
    if (price === null) return;
    const stock = window.prompt("Stock status: In stock, Low stock, or Out of stock", product.stock);
    if (!stock) return;
    if (!["In stock", "Low stock", "Out of stock"].includes(stock)) {
      window.alert("Use exactly: In stock, Low stock, or Out of stock.");
      return;
    }
    setProductRecords((previous) => previous.map((item) =>
      item.id === product.id
        ? { ...item, name: name.trim(), category: category.trim(), price: price.trim(), stock: stock as Product["stock"] }
        : item
    ));
  }

  function saveSettings() {
    if (!settings.storeName.trim() || !settings.location.trim() || !settings.whatsapp.trim() || !settings.deliveryArea.trim()) {
      setSettingsError("Please complete all required fields.");
      setSettingsMessage("");
      return;
    }
    if (!/^[+\d\s()-]{8,20}$/.test(settings.whatsapp)) {
      setSettingsError("Please enter a valid WhatsApp phone number.");
      setSettingsMessage("");
      return;
    }
    if (!/^\d+(\.\d+)?$/.test(settings.freeDeliveryKm) || Number(settings.freeDeliveryKm) <= 0) {
      setSettingsError("Enter a valid free delivery distance.");
      setSettingsMessage("");
      return;
    }
    setSettingsError("");
    setSettingsMessage("Settings saved in this browser.");
    addNotification("Settings saved", "Your store preview settings were updated.");
  }

  function resetSettings() {
    if (!window.confirm("Reset settings to the default values?")) return;
    setSettings(defaultSettings);
    setSettingsError("");
    setSettingsMessage("Default settings restored.");
  }

  const statusCounts = (["Delivered", "Approved", "Pending", "Rejected"] as OrderStatus[]).map((status) => ({
    label: status,
    value: orderRecords.length
      ? Math.round((orderRecords.filter((order) => order.status === status).length / orderRecords.length) * 100)
      : 0,
    count: orderRecords.filter((order) => order.status === status).length,
    color: status === "Delivered" ? "bg-[#168447]" : status === "Approved" ? "bg-blue-500" : status === "Pending" ? "bg-amber-500" : "bg-[#800020]",
  }));

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#202124]">
      {mobileOpen && (
        <button aria-label="Close sidebar" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#EAE4D9] bg-white transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[76px] items-center justify-between border-b border-[#F0ECE4] px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#168447] text-lg font-black text-white">R</div>
            <div>
              <p className="text-sm font-extrabold tracking-tight">Rashid Mega Mart</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#96918A]">Admin workspace</p>
            </div>
          </div>
          <button onClick={() => setMobileOpen(false)} className="rounded-lg p-2 text-[#77736D] lg:hidden" aria-label="Close menu"><X size={19} /></button>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#AAA49A]">Workspace</p>
          <nav className="space-y-1">
            {navigation.map(({ label, icon: Icon }) => (
              <button key={label} onClick={() => navigate(label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${active === label ? "bg-[#EAF4EC] text-[#106B38]" : "text-[#77736D] hover:bg-[#F8F6F1] hover:text-[#202124]"}`}>
                <Icon size={18} />
                <span className="flex-1">{label}</span>
                {label === "Orders" && pendingCount > 0 && <span className="rounded-full bg-[#800020] px-2 py-0.5 text-[10px] text-white">{pendingCount}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 px-4">
          <p className="mb-3 px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#AAA49A]">Preferences</p>
          <button onClick={() => navigate("Settings")} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${active === "Settings" ? "bg-[#EAF4EC] text-[#106B38]" : "text-[#77736D] hover:bg-[#F8F6F1]"}`}>
            <Settings size={18} /> Settings
          </button>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-[#F8F5EC] p-4">
            <div className="flex items-center gap-2 text-[#168447]">
              <span className="size-2 rounded-full bg-[#168447]" />
              <span className="text-xs font-extrabold">Frontend preview</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-[#77736D]">Preview data is stored in this browser. Backend connection is not active.</p>
          </div>
          <div className="mt-5 rounded-2xl border border-[#EAE4D9] bg-white px-3 py-3">
            <Image src="/Noor/Stamp.png" alt="Al Noor Technologies" width={160} height={60} className="h-10 w-full object-contain object-left" />
            <p className="mt-2 text-[10px] font-bold tracking-wide text-[#77736D]">Managed by Al Noor Technologies</p>
          </div>
          <div className="mt-4 flex items-center gap-3 px-2">
            <div className="flex size-9 items-center justify-center rounded-full bg-[#800020] text-xs font-extrabold text-white">MR</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-extrabold">Store Owner</p>
              <p className="text-[10px] text-[#96918A]">Administrator preview</p>
            </div>
            <ChevronDown size={15} className="text-[#96918A]" />
          </div>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#EAE4D9] bg-[#F7F5EF]/95 px-4 backdrop-blur-md sm:px-7 lg:px-9">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="rounded-xl border border-[#EAE4D9] bg-white p-2.5 lg:hidden" aria-label="Open menu"><Menu size={19} /></button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#96918A]">Rashid Mega Mart / Admin</p>
              <h1 className="mt-0.5 text-lg font-extrabold tracking-tight">{active}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden items-center gap-2 border-r border-[#EAE4D9] pr-3 sm:flex">
              <Image src="/Noor/Stamp.png" alt="Al Noor Technologies" width={110} height={42} className="h-8 w-[90px] object-contain" />
              <span className="hidden text-[9px] font-bold leading-tight text-[#77736D] xl:block">Managed by<br />Al Noor Technologies</span>
            </div>
            <span className="hidden rounded-full border border-[#EAE4D9] bg-white px-3 py-2 text-[11px] font-bold text-[#77736D] sm:inline-flex">Rewa, Madhya Pradesh</span>
            <div className="relative">
              <button aria-label="Notifications" aria-expanded={noticeOpen} onClick={() => setNoticeOpen((value) => !value)} className="relative rounded-xl border border-[#EAE4D9] bg-white p-2.5 text-[#77736D] hover:text-[#168447]">
                <Bell size={18} />
                {unreadCount > 0 && <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-[#800020] px-1 text-[10px] font-bold text-white">{unreadCount}</span>}
              </button>
              {noticeOpen && (
                <div className="absolute right-0 top-14 z-50 w-[min(90vw,360px)] overflow-hidden rounded-2xl border border-[#EAE4D9] bg-white shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#F0ECE4] p-4">
                    <div><p className="text-sm font-extrabold">Notifications</p><p className="text-[11px] text-[#96918A]">{unreadCount} unread</p></div>
                    <button onClick={() => setNotifications((previous) => previous.map((item) => ({ ...item, read: true })))} className="text-[11px] font-bold text-[#168447] hover:underline">Mark all read</button>
                  </div>
                  <div className="max-h-[340px] overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="p-6 text-center text-xs text-[#96918A]">You are all caught up.</p>
                    ) : notifications.map((notice) => (
                      <button key={notice.id} onClick={() => setNotifications((previous) => previous.map((item) => item.id === notice.id ? { ...item, read: true } : item))} className={`block w-full border-b border-[#F5F1E9] px-4 py-3 text-left hover:bg-[#FAF8F3] ${notice.read ? "opacity-70" : "bg-[#F7FBF7]"}`}>
                        <div className="flex items-start gap-3">
                          <span className={`mt-1.5 size-2 shrink-0 rounded-full ${notice.read ? "bg-stone-300" : "bg-[#168447]"}`} />
                          <span className="min-w-0 flex-1"><span className="block text-xs font-extrabold">{notice.title}</span><span className="mt-1 block text-[11px] leading-5 text-[#77736D]">{notice.message}</span><span className="mt-1 block text-[10px] text-[#AAA49A]">{notice.time}</span></span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between border-t border-[#F0ECE4] p-3">
                    <button onClick={() => setNotifications([])} className="text-[11px] font-bold text-red-600 hover:underline">Clear all</button>
                    <button onClick={() => setNoticeOpen(false)} className="text-[11px] font-bold text-[#77736D] hover:underline">Close</button>
                  </div>
                </div>
              )}
            </div>
            <div className="hidden size-9 items-center justify-center rounded-full bg-[#800020] text-xs font-extrabold text-white sm:flex">MR</div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-4 py-7 sm:px-7 lg:px-9">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">{active === "Dashboard" ? "Good morning, Admin" : active}</h2>
              <p className="mt-1 text-sm text-[#89847C]">{active === "Dashboard" ? "Here is what is happening with your store today." : `Manage your store ${active.toLowerCase()} from here.`}</p>
            </div>
            <span className="rounded-lg border border-[#EAE4D9] bg-white px-3 py-2 text-xs font-bold text-[#77736D]">{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
          </div>

          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-[#E9DFAF] bg-[#FFF9E8] px-4 py-3 text-xs leading-5 text-[#77652B]">
            <AlertTriangle size={17} className="mt-0.5 shrink-0" />
            <p><strong>Preview mode:</strong> All orders, products, kits and settings on this page are sample/local preview data. They are not connected to a live database or customer checkout.</p>
          </div>

          {active === "Dashboard" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard title="Total Orders" value={String(orderRecords.length)} change="Current preview records" icon={ShoppingBag} />
                <MetricCard title="Pending Orders" value={String(pendingCount).padStart(2, "0")} change={pendingCount ? "Needs attention" : "All caught up"} icon={Clock3} positive={pendingCount === 0} />
                <MetricCard title="Order Value" value={formatPrice(revenue)} change="Non-rejected preview orders" icon={IndianRupee} />
                <MetricCard title="Active Products" value={String(activeProducts)} change={`${productRecords.length} total products`} icon={Package} />
              </div>

              <div className="mt-6 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
                <section className="rounded-2xl border border-[#EAE4D9] bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div><h3 className="font-extrabold">Order activity</h3><p className="mt-1 text-xs text-[#96918A]">Current sample order statuses</p></div>
                    <button onClick={() => navigate("Orders")} className="rounded-lg border border-[#EAE4D9] px-3 py-2 text-xs font-bold text-[#77736D]">View orders <ChevronDown className="ml-1 inline -rotate-90" size={13} /></button>
                  </div>
                  <div className="mt-7 space-y-5">
                    {statusCounts.map((item) => (
                      <div key={item.label}>
                        <div className="mb-2 flex justify-between text-xs"><span className="font-bold text-[#55514B]">{item.label} <span className="font-medium text-[#96918A]">({item.count})</span></span><span className="font-extrabold">{item.value}%</span></div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-[#F2EFE8]"><div className={`h-full rounded-full transition-all ${item.color}`} style={{ width: `${item.value}%` }} /></div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl border border-[#EAE4D9] bg-white p-5 sm:p-6">
                  <h3 className="font-extrabold">Quick actions</h3>
                  <p className="mt-1 text-xs text-[#96918A]">Common admin tasks</p>
                  <div className="mt-5 grid gap-3">
                    <button onClick={() => navigate("Orders")} className="flex items-center gap-3 rounded-xl bg-[#F7F3E9] p-4 text-left transition hover:bg-[#EAF4EC]"><ShoppingBag className="text-[#168447]" size={19} /><span className="flex-1 text-xs font-extrabold">Review orders</span><ArrowUpRight size={16} /></button>
                    <button onClick={() => { navigate("Grocery Kits"); }} className="flex items-center gap-3 rounded-xl bg-[#FFF5E5] p-4 text-left transition hover:bg-[#FFEDCE]"><Package className="text-[#A36B14]" size={19} /><span className="flex-1 text-xs font-extrabold">Manage grocery kits</span><ArrowUpRight size={16} /></button>
                    <button onClick={() => navigate("Products")} className="flex items-center gap-3 rounded-xl bg-[#F1F3FF] p-4 text-left transition hover:bg-[#E6E9FF]"><Boxes className="text-[#5263B8]" size={19} /><span className="flex-1 text-xs font-extrabold">Manage inventory</span><ArrowUpRight size={16} /></button>
                  </div>
                </section>
              </div>

              <section className="mt-6 overflow-hidden rounded-2xl border border-[#EAE4D9] bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE4] p-5">
                  <div><h3 className="font-extrabold">Recent orders</h3><p className="mt-1 text-xs text-[#96918A]">Latest preview order activity</p></div>
                  <button onClick={() => navigate("Orders")} className="text-xs font-extrabold text-[#168447] hover:underline">View all orders â†’</button>
                </div>
                <OrderTable rows={orderRecords.slice(0, 4)} onStatusChange={updateOrderStatus} />
              </section>
            </>
          )}

          {active === "Orders" && (
            <section className="overflow-hidden rounded-2xl border border-[#EAE4D9] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE4] p-5">
                <SectionHeading title="All orders" description={`${filteredOrders.length} matching preview orders`} />
                <button onClick={exportOrders} className="flex items-center gap-2 rounded-xl bg-[#168447] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#106B38]"><Download size={14} /> Export CSV</button>
              </div>
              <div className="flex flex-wrap gap-3 p-5">
                <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-[#EAE4D9] px-3">
                  <Search size={16} className="text-[#96918A]" />
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search order or customer..." className="h-10 w-full bg-transparent text-sm outline-none" />
                  {search && <button onClick={() => setSearch("")} aria-label="Clear search"><X size={15} /></button>}
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#EAE4D9] px-3">
                  <SlidersHorizontal size={15} className="text-[#96918A]" />
                  <select aria-label="Filter orders by status" value={orderFilter} onChange={(event) => setOrderFilter(event.target.value)} className="h-10 bg-transparent text-xs font-bold outline-none">
                    {["All", "Pending", "Approved", "Packed", "Out for delivery", "Delivered", "Rejected"].map((status) => <option key={status}>{status}</option>)}
                  </select>
                </div>
              </div>
              <OrderTable rows={filteredOrders} onStatusChange={updateOrderStatus} />
            </section>
          )}

          {active === "Grocery Kits" && (
            <section className="overflow-hidden rounded-2xl border border-[#EAE4D9] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE4] p-5">
                <SectionHeading title="Grocery kits" description="Manage kit names, preview prices and included item counts" />
                <button onClick={addKit} className="flex items-center gap-2 rounded-xl bg-[#168447] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#106B38]"><Plus size={15} /> Add kit</button>
              </div>
              {kitRecords.length === 0 ? <EmptyState title="No grocery kits yet" action="Add your first kit" onClick={addKit} /> : (
                <div className="grid gap-4 p-5 md:grid-cols-2">
                  {kitRecords.map((kit, index) => (
                    <div key={kit.id} className={`rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${index % 2 === 0 ? "border-[#E7EBD9] bg-gradient-to-br from-[#F5F8EA] to-white" : "border-[#F0E2D0] bg-gradient-to-br from-[#FFF5E8] to-white"}`}>
                      <div className="flex items-start justify-between">
                        <div className={`flex size-12 items-center justify-center rounded-2xl ${index % 2 === 0 ? "bg-[#E1EDD7] text-[#168447]" : "bg-[#FCE8CD] text-[#A36B14]"}`}><Package size={23} /></div>
                        <div className="flex gap-1">
                          <button onClick={() => editKit(kit)} aria-label={`Edit ${kit.name}`} className="rounded-lg border border-[#EAE4D9] bg-white p-2 text-[#77736D] hover:text-[#168447]"><Pencil size={14} /></button>
                          <button onClick={() => setKitRecords((previous) => previous.map((item) => item.id === kit.id ? { ...item, status: item.status === "Active" ? "Inactive" : "Active" } : item))} aria-label="Toggle kit status" className="rounded-lg border border-[#EAE4D9] bg-white p-2 text-[#77736D]"><Eye size={14} /></button>
                          <button onClick={() => { if (window.confirm(`Delete ${kit.name}?`)) setKitRecords((previous) => previous.filter((item) => item.id !== kit.id)); }} aria-label={`Delete ${kit.name}`} className="rounded-lg border border-[#EAE4D9] bg-white p-2 text-red-600"><Trash2 size={14} /></button>
                        </div>
                      </div>
                      <h4 className="mt-4 text-base font-extrabold">{kit.name}</h4>
                      <p className="mt-1 text-xs text-[#96918A]">{kit.items} included items</p>
                      <div className="mt-5 flex items-center justify-between border-t border-[#EAE4D9] pt-4">
                        <span className="text-xl font-extrabold text-[#800020]">{kit.price > 0 ? formatPrice(kit.price) : "Price not set"}</span>
                        <Status value={kit.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <p className="border-t border-[#F0ECE4] px-5 py-3 text-[11px] text-[#96918A]">Changes here are local preview changes. They do not update the customer-facing kit catalog yet.</p>
            </section>
          )}

          {active === "Products" && (
            <section className="overflow-hidden rounded-2xl border border-[#EAE4D9] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE4] p-5">
                <SectionHeading title="Product inventory" description={`${productRecords.length} products in preview inventory`} />
                <button onClick={addProduct} className="flex items-center gap-2 rounded-xl bg-[#168447] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#106B38]"><Plus size={15} /> Add product</button>
              </div>
              {productRecords.length === 0 ? <EmptyState title="No products yet" action="Add your first product" onClick={addProduct} /> : (
                <div className="divide-y divide-[#F0ECE4]">
                  {productRecords.map((product) => (
                    <div key={product.id} className="flex flex-wrap items-center gap-3 px-5 py-4 transition hover:bg-[#FCFBF8]">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-[#F7F3E9] text-[#168447]"><Boxes size={18} /></div>
                      <div className="min-w-0 flex-1"><p className="text-sm font-extrabold">{product.name}</p><p className="mt-1 text-xs text-[#96918A]">{product.category}</p></div>
                      <Status value={product.stock} />
                      <span className="min-w-16 text-right text-sm font-bold">{product.price ? formatPrice(Number(product.price)) : "Not set"}</span>
                      <button onClick={() => editProduct(product)} aria-label={`Edit ${product.name}`} className="rounded-lg border border-[#EAE4D9] p-2 text-[#77736D] hover:text-[#168447]"><Pencil size={14} /></button>
                      <button onClick={() => { if (window.confirm(`Delete ${product.name}?`)) setProductRecords((previous) => previous.filter((item) => item.id !== product.id)); }} aria-label={`Delete ${product.name}`} className="rounded-lg border border-[#EAE4D9] p-2 text-red-600"><Trash2 size={14} /></button>
                    </div>
                  ))}
                </div>
              )}
              <p className="border-t border-[#F0ECE4] px-5 py-3 text-[11px] text-[#96918A]">Unconfirmed product prices are intentionally left blank. These changes are not synced to the live store.</p>
            </section>
          )}

          {active === "Analytics" && (
            <div className="space-y-5">
              <section className="rounded-2xl border border-[#EAE4D9] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <SectionHeading title="Store performance" description="Calculated from the current preview order records" />
                  <span className="rounded-lg bg-[#EAF4EC] px-3 py-2 text-xs font-bold text-[#168447]">Live preview calculation</span>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-[#EAF4EC] p-4"><p className="text-xs font-bold text-[#168447]">Order value</p><p className="mt-2 text-2xl font-extrabold text-[#106B38]">{formatPrice(revenue)}</p><p className="mt-1 text-[11px] text-[#168447]">Excluding rejected orders</p></div>
                  <div className="rounded-xl bg-[#EAF1FF] p-4"><p className="text-xs font-bold text-blue-700">Total orders</p><p className="mt-2 text-2xl font-extrabold text-blue-900">{orderRecords.length}</p><p className="mt-1 text-[11px] text-blue-700">Preview records</p></div>
                  <div className="rounded-xl bg-[#FFF4DF] p-4"><p className="text-xs font-bold text-amber-700">Pending</p><p className="mt-2 text-2xl font-extrabold text-amber-900">{pendingCount}</p><p className="mt-1 text-[11px] text-amber-700">Awaiting approval</p></div>
                </div>
              </section>

              <section className="rounded-2xl border border-[#EAE4D9] bg-white p-5">
                <h3 className="font-extrabold">Orders by status</h3>
                <p className="mt-1 text-xs text-[#96918A]">Distribution based on current preview orders</p>
                <div className="mt-7 space-y-5">
                  {statusCounts.map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex justify-between text-xs"><span className="font-bold">{item.label} <span className="text-[#96918A]">({item.count})</span></span><span className="font-extrabold">{item.value}%</span></div>
                      <div className="h-3 overflow-hidden rounded-full bg-[#F2EFE8]"><div className={`h-full rounded-full transition-all ${item.color}`} style={{ width: `${item.value}%` }} /></div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-[#EAE4D9] bg-white p-5">
                <h3 className="font-extrabold">Inventory overview</h3>
                <p className="mt-1 text-xs text-[#96918A]">Current product stock status</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {(["In stock", "Low stock", "Out of stock"] as Product["stock"][]).map((status) => {
                    const count = productRecords.filter((product) => product.stock === status).length;
                    return <div key={status} className="rounded-xl bg-[#FAF8F3] p-4"><Status value={status} /><p className="mt-3 text-2xl font-extrabold">{count}</p><p className="mt-1 text-[11px] text-[#96918A]">Products</p></div>;
                  })}
                </div>
              </section>
            </div>
          )}

          {active === "Settings" && (
            <section className="max-w-3xl overflow-hidden rounded-2xl border border-[#EAE4D9] bg-white">
              <div className="border-b border-[#F0ECE4] p-5 sm:p-7">
                <SectionHeading title="Store settings" description="Update the store information used in this admin preview." />
              </div>
              <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
                {([
                  ["storeName", "Store name"],
                  ["location", "Store location"],
                  ["whatsapp", "WhatsApp number"],
                  ["deliveryArea", "Delivery area"],
                  ["freeDeliveryKm", "Free delivery distance (KM)"],
                  ["paymentMethods", "Payment methods"],
                ] as const).map(([key, label]) => (
                  <label key={key} className="block">
                    <span className="mb-2 block text-xs font-bold text-[#77736D]">{label}</span>
                    <input value={settings[key]} onChange={(event) => { setSettings((previous) => ({ ...previous, [key]: event.target.value })); setSettingsMessage(""); setSettingsError(""); }} className="h-11 w-full rounded-xl border border-[#EAE4D9] bg-[#FAF8F3] px-3 text-sm font-semibold outline-none transition focus:border-[#168447] focus:ring-2 focus:ring-[#168447]/10" />
                  </label>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-[#F0ECE4] p-5 sm:px-7">
                <button onClick={saveSettings} className="flex items-center gap-2 rounded-xl bg-[#168447] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#106B38]"><Check size={15} /> Save changes</button>
                <button onClick={resetSettings} className="flex items-center gap-2 rounded-xl border border-[#EAE4D9] px-4 py-3 text-xs font-bold text-[#77736D] hover:bg-[#FAF8F3]"><RotateCcw size={14} /> Reset defaults</button>
                {settingsMessage && <span className="text-xs font-bold text-[#168447]">{settingsMessage}</span>}
                {settingsError && <span role="alert" className="text-xs font-bold text-red-600">{settingsError}</span>}
              </div>
              <p className="px-5 pb-5 text-[11px] text-[#96918A] sm:px-7">These settings are stored locally in this browser only. They do not change the live storefront or WhatsApp configuration.</p>
            </section>
          )}

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE4D9] py-5 text-[10px] font-semibold text-[#A09A90]">
            <span>Â© {new Date().getFullYear()} Rashid Mega Mart Â· Admin preview</span>
            <div className="flex items-center gap-2">
              <Image src="/Noor/Stamp.png" alt="Al Noor Technologies" width={100} height={38} className="h-7 w-[76px] object-contain" />
              <span>Managed by Al Noor Technologies</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

function EmptyState({ title, action, onClick }: { title: string; action: string; onClick: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-[#F7F3E9] text-[#168447]"><Package size={22} /></div>
      <p className="mt-3 text-sm font-extrabold">{title}</p>
      <button onClick={onClick} className="mt-4 rounded-xl bg-[#168447] px-4 py-2.5 text-xs font-bold text-white">{action}</button>
    </div>
  );
}

function OrderTable({ rows, onStatusChange }: { rows: Order[]; onStatusChange: (id: string, status: OrderStatus) => void }) {
  if (rows.length === 0) {
    return <div className="p-10 text-center text-sm text-[#96918A]">No matching orders found.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left">
        <thead className="bg-[#FAF8F3] text-[10px] font-extrabold uppercase tracking-wider text-[#96918A]">
          <tr>
            <th className="px-5 py-3">Order ID</th>
            <th className="px-5 py-3">Customer</th>
            <th className="px-5 py-3">Order items</th>
            <th className="px-5 py-3">Amount</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3">Update status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0ECE4]">
          {rows.map((order) => (
            <tr key={order.id} className="text-xs transition hover:bg-[#FCFBF8]">
              <td className="px-5 py-4 font-extrabold text-[#800020]">{order.id}<p className="mt-1 font-medium text-[#96918A]">{order.date}</p></td>
              <td className="px-5 py-4"><p className="font-bold">{order.customer}</p><p className="mt-1 text-[#96918A]">{order.phone}</p></td>
              <td className="px-5 py-4 font-semibold text-[#77736D]">{order.items}</td>
              <td className="px-5 py-4 font-extrabold">{formatPrice(order.amount)}</td>
              <td className="px-5 py-4"><Status value={order.status} /></td>
              <td className="px-5 py-4">
                <select aria-label={`Update status for ${order.id}`} value={order.status} onChange={(event) => onStatusChange(order.id, event.target.value as OrderStatus)} className="rounded-lg border border-[#EAE4D9] bg-white px-2 py-2 text-[11px] font-bold outline-none focus:border-[#168447]">
                  {(["Pending", "Approved", "Packed", "Out for delivery", "Delivered", "Rejected"] as OrderStatus[]).map((status) => <option key={status}>{status}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
