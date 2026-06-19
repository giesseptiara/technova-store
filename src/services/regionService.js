import axios from "axios";

const API =
  "https://www.emsifa.com/api-wilayah-indonesia/api";

export const regionService = {
  getProvinces() {
    return axios.get(
      `${API}/provinces.json`
    );
  },

  getCities(provinceId) {
    return axios.get(
      `${API}/regencies/${provinceId}.json`
    );
  },

  getDistricts(cityId) {
    return axios.get(
      `${API}/districts/${cityId}.json`
    );
  },
};