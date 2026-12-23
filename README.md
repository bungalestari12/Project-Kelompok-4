# Kelompok-4-End-Point

## Login

Semua endpoint inti harus diakses setelah login melalui `POST /login`.

Contoh body untuk role admin:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Contoh body untuk role pelanggan:

```json
{
  "username": "pelanggan",
  "password": "pelanggan123"
}
```

Setelah login, kirim token dari respons pada header `token` untuk setiap request.

Token juga dapat dimasukkan otomatis di Postman dengan mengimpor
`postman_collection.json`. Script pada request Login menyimpan token ke
variabel collection `token`, lalu request lain menggunakan `{{token}}`.
Request Logout menghapus token tersebut secara otomatis.

### Hak akses

- `admin`: dapat melihat data dan mengelola seluruh pemesanan.
- `pelanggan`: dapat melihat data dan membuat pemesanan.