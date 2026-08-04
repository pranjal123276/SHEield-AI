import { users } from "../data/mockData";

export default function UserTable() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">
          Recent Users
        </h2>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          {users.length} Users
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">

          <thead>
            <tr className="border-b">
              <th className="pb-3 text-left font-semibold text-slate-500">
                Name
              </th>

              <th className="pb-3 text-left font-semibold text-slate-500">
                Email
              </th>

              <th className="pb-3 text-left font-semibold text-slate-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b last:border-none"
              >
                <td className="py-4 font-medium">
                  {user.name}
                </td>

                <td className="py-4 text-slate-500">
                  {user.email}
                </td>

                <td className="py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}