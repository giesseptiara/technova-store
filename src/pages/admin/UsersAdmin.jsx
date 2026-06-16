import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import { userService } from "../../services/userService";

export default function UsersAdmin() {

  const [users,
    setUsers] =
    useState([]);

  const loadUsers =
    async () => {

      const data =
        await userService.getUsers();

      setUsers(data);
    };

  useEffect(() => {
    loadUsers();
  }, []);

  const updateRole =
    async (
      id,
      role
    ) => {

      await userService.updateRole(
        id,
        role
      );

      loadUsers();
    };

  return (
    <AdminLayout>

      <h1
        className="
        text-3xl
        font-bold
        mb-8
        "
      >
        Users
      </h1>

      <div
        className="
        bg-white
        rounded-2xl
        overflow-hidden
        "
      >

        <table
          className="w-full"
        >
          <thead>

            <tr>

              <th>Name</th>

              <th>Email</th>

              <th>Role</th>

            </tr>

          </thead>

          <tbody>

            {users.map(
              (user) => (

                <tr
                  key={user.id}
                >

                  <td>
                    {
                      user.full_name
                    }
                  </td>

                  <td>
                    {user.email}
                  </td>

                  <td>

                    <select
                      value={
                        user.role
                      }
                      onChange={(e) =>
                        updateRole(
                          user.id,
                          e.target.value
                        )
                      }
                    >
                      <option value="user">
                        User
                      </option>

                      <option value="admin">
                        Admin
                      </option>
                    </select>

                  </td>

                </tr>
              )
            )}

          </tbody>
        </table>

      </div>

    </AdminLayout>
  );
}