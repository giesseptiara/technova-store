import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { useCartStore } from "../../store/cartStore";
import { orderService } from "../../services/orderService";
import Swal from "sweetalert2";
import { supabase } from "../../services/supabase";
import { useState, useEffect } from "react";

export default function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    getTotalPrice,
    clearCart,
  } = useCartStore();

  const {
    register,
    handleSubmit,
    watch,
  } = useForm();

  const [mapsLink, setMapsLink] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedPayment = watch("payment_method");

  const [provinces, setProvinces] = useState([]);
  const [regencies, setRegencies] = useState([]);
  const [districts, setDistricts] = useState([]);

  const selectedProvince = watch("province_id");
  const selectedRegency = watch("city_id");

  useEffect(() => {
    fetch(
      "https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json"
    )
      .then((res) => res.json())
      .then(setProvinces);
  }, []);

  // ...
}