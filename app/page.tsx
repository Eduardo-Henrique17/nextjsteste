"use client";

import { useState } from "react";

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setDescription(null);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Escolha uma imagem antes de enviar.");
      return;
    }

    setLoading(true);
    setError(null);
    setDescription(null);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch("http://localhost:8000/describe", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error(`Erro ${res.status}: ${await res.text()}`);
      }

      const data = await res.json();
      setDescription(data.description);
    } catch (err: any) {
      setError(err.message || "Erro ao enviar imagem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Descrição de Imagens com LLaMA 🦙
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-4 bg-white p-6 rounded-2xl shadow-md w-full max-w-md"
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="border border-gray-300 p-2 rounded w-full"
        />

        {preview && (
          <img
            src={preview}
            alt="preview"
            className="w-full rounded-lg border border-gray-200"
          />
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Processando..." : "Enviar Imagem"}
        </button>
      </form>

      {error && (
        <p className="text-red-600 mt-4 font-semibold text-center">{error}</p>
      )}

      {description && (
        <div className="mt-6 bg-white shadow p-4 rounded-2xl max-w-xl">
          <h2 className="text-xl font-semibold mb-2">Descrição Gerada:</h2>
          <p className="text-gray-800 whitespace-pre-wrap">{description}</p>
        </div>
      )}
    </main>
  );
}
