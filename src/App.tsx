import { useState } from "react";
import { RegistrationForm } from "./components/RegistrationForm";
import { SummaryCard } from "./components/SummaryCard";
import { RegistrationFormData } from "./schemas/registrationSchema";

export default function App() {
  const [submittedData, setSubmittedData] = useState<RegistrationFormData | null>(null);

  return (
    <main>
      <h1>Form Pendaftaran Sertifikasi</h1>

      <RegistrationForm onSuccessSubmit={(data) => setSubmittedData(data)} />

      {submittedData && <SummaryCard data={submittedData} />}
    </main>
  );
}