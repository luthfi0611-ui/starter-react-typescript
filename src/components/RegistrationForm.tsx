import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registrationSchema,
  RegistrationFormData,
  TOOLS_OPTIONS,
  BIDANG_OPTIONS,
} from "../schemas/registrationSchema";

interface Props {
  onSuccessSubmit: (data: RegistrationFormData) => void;
}

export function RegistrationForm({ onSuccessSubmit }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: {
      tools: [],
      persetujuan: undefined,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSuccessSubmit)}>
      {/* 1. Nama Lengkap */}
      <div>
        <label>Nama Lengkap: </label>
        <input type="text" {...register("namaLengkap")} />
        {errors.namaLengkap && (
          <p style={{ color: "red" }}>{errors.namaLengkap.message}</p>
        )}
      </div>

      <br />

      {/* 2. NIS */}
      <div>
        <label>NIS: </label>
        <input type="number" {...register("nis")} />
        {errors.nis && <p style={{ color: "red" }}>{errors.nis.message}</p>}
      </div>

      <br />

      {/* 3. Umur */}
      <div>
        <label>Umur: </label>
        <input type="number" {...register("umur")} />
        {errors.umur && <p style={{ color: "red" }}>{errors.umur.message}</p>}
      </div>

      <br />

      {/* 4. Jenis Kelamin */}
      <div>
        <label>Jenis Kelamin: </label>
        <label>
          <input type="radio" value="Laki-laki" {...register("jenisKelamin")} />
          Laki-laki
        </label>
        <label>
          <input type="radio" value="Perempuan" {...register("jenisKelamin")} />
          Perempuan
        </label>
        {errors.jenisKelamin && (
          <p style={{ color: "red" }}>{errors.jenisKelamin.message}</p>
        )}
      </div>

      <br />

      {/* 5. Bidang Sertifikasi */}
      <div>
        <label>Bidang Sertifikasi: </label>
        <select {...register("bidangSertifikasi")}>
          <option value="">-- Pilih Bidang --</option>
          {BIDANG_OPTIONS.map((bidang) => (
            <option key={bidang} value={bidang}>
              {bidang}
            </option>
          ))}
        </select>
        {errors.bidangSertifikasi && (
          <p style={{ color: "red" }}>{errors.bidangSertifikasi.message}</p>
        )}
      </div>

      <br />

      {/* 6. Tools yang Dikuasai */}
      <div>
        <label>Tools yang Dikuasai:</label>
        {TOOLS_OPTIONS.map((tool) => (
          <div key={tool}>
            <label>
              <input type="checkbox" value={tool} {...register("tools")} />
              {tool}
            </label>
          </div>
        ))}
        {errors.tools && <p style={{ color: "red" }}>{errors.tools.message}</p>}
      </div>

      <br />

      {/* 7. Persetujuan Tata Tertib */}
      <div>
        <label>
          <input type="checkbox" {...register("persetujuan")} />
          Saya menyetujui seluruh tata tertib
        </label>
        {errors.persetujuan && (
          <p style={{ color: "red" }}>{errors.persetujuan.message}</p>
        )}
      </div>

      <br />

      {/* 8. Tombol Kirim (Hidden kalau masih ada error / belum valid) */}
      {isValid && <button type="submit">Kirim Pendaftaran</button>}
    </form>
  );
}