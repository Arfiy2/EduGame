export default function AccountsPage({ accounts, setAccounts, isTeacher }) {
  return (
    <section className="content-card">
      <h2>Kelas & Siswa</h2>
      <p>Daftar guru dan siswa yang terdaftar dalam platform.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>Email</th>
              <th>Peran</th>
              {isTeacher && <th>Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => (
              <tr key={account.email}>
                <td><strong>{account.name}</strong></td>
                <td>{account.email}</td>
                <td>
                  <span className={`role-pill ${account.role}`}>
                    {account.role}
                  </span>
                </td>
                {isTeacher && (
                  <td>
                    {account.role !== "guru" && (
                      <button
                        className="delete-button"
                        onClick={() =>
                          setAccounts(
                            accounts.filter((item) => item.email !== account.email)
                          )
                        }
                      >
                        Hapus
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}