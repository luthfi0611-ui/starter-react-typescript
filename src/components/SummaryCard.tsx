import { RegistrationFormData } from "../schemas/registrationSchema";

interface Props {
  data: RegistrationFormData;
}

export function SummaryCard({ data }: Props) {
  return (
    <div>
      <hr />
      <h2>Ringkasan Data Pendaftaran Santri</h2>
      <ul>
        <li>Nama Lengkap: {data.namaLengkap}</li>
        <li>NIS: {data.nis}</li>
        <li>Umur: {data.umur} Tahun</li>
        <li>Jenis Kelamin: {data.jenisKelamin}</li>
        <li>Bidang Sertifikasi: {data.bidangSertifikasi}</li>
        <li>Tools Dikuasai: {data.tools.join(", ")}</li>
      </ul>
    </div>
  );
}