import {
  useEffect,
  useState,
} from "react";

import AdminLayout from "../../layouts/AdminLayout";

import {
  categoryService,
} from "../../services/categoryService";

export default function CategoriesAdmin() {
  const [categories,
    setCategories] =
    useState([]);

  const [name,
    setName] =
    useState("");

  const loadCategories =
    async () => {
      const data =
        await categoryService.getCategories();

      setCategories(data);
    };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate =
    async () => {
      if (!name) return;

      await categoryService.createCategory(
        name
      );

      setName("");

      loadCategories();
    };

  const handleDelete =
    async (id) => {
      await categoryService.deleteCategory(
        id
      );

      loadCategories();
    };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">
        Categories
      </h1>

      <div className="flex gap-3 mb-6">
        <input
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          className="
          border
          p-3
          flex-1
          "
          placeholder="Category Name"
        />

        <button
          onClick={
            handleCreate
          }
          className="
          bg-blue-600
          text-white
          px-5
          "
        >
          Add
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6">
        {categories.map(
          (category) => (
            <div
              key={category.id}
              className="
              flex
              justify-between
              py-3
              border-b
              "
            >
              <span>
                {category.name}
              </span>

              <button
                className="text-red-500"
                onClick={() =>
                  handleDelete(
                    category.id
                  )
                }
              >
                Delete
              </button>
            </div>
          )
        )}
      </div>
    </AdminLayout>
  );
}