import { Routes, Route } from "react-router-dom";

import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";
import Products from "../pages/public/Products";
import ProductDetail from "../pages/public/ProductDetail";
import Cart from "../pages/public/Cart";
import Checkout from "../pages/public/Checkout";
import Dashboard from "../pages/admin/Dashboard";
import ProductForm from "../pages/admin/ProductForm";
import ProductsAdmin from "../pages/admin/ProductsAdmin";
import CategoriesAdmin from "../pages/admin/CategoriesAdmin";
import EditProduct from "../pages/admin/EditProduct";
import OrdersAdmin from "../pages/admin/OrdersAdmin";
import UsersAdmin from "../pages/admin/UsersAdmin";
import PrivateRoute from "../routes/PrivateRoute";
import AdminRoute from "../routes/AdminRoute";
import Orders from "../pages/public/Orders";
import Profile from "../pages/public/Profile";
import NotFound from "../pages/public/NotFound";


export default function AppRoutes() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/products"
        element={<Products />}
      />

      <Route
        path="/products/:id"
        element={<ProductDetail />}
      />

      <Route
        path="/cart"
        element={<Cart />}
        />

        <Route
        path="/checkout"
        element={
            <PrivateRoute>
            <Checkout />
            </PrivateRoute>
        }
        />

        <Route
        path="/admin"
        element={
            <AdminRoute>
            <Dashboard />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/products/new"
        element={
            <AdminRoute>
            <ProductForm />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/products"
        element={
            <AdminRoute>
            <ProductsAdmin />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/products/edit/:id"
        element={
            <AdminRoute>
            <EditProduct />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/categories"
        element={
            <AdminRoute>
            <CategoriesAdmin />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/orders"
        element={
            <AdminRoute>
            <OrdersAdmin />
            </AdminRoute>
        }
        />

        <Route
        path="/admin/users"
        element={
            <AdminRoute>
            <UsersAdmin />
            </AdminRoute>
        }
        />

        <Route
        path="/orders"
        element={
          <PrivateRoute>
            <Orders />
          </PrivateRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />

      <Route
        path="*"
        element={<NotFound />}
      />



    </Routes>
  );
}