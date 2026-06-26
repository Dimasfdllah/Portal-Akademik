import { useState, useEffect, useCallback } from "react";
import studentNilaiService from "../services/studentNilaiService";

export default function useStudentNilai() {
  const [nilaiList, setNilaiList] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const fetchNilai = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await studentNilaiService.getMyNilai();

      setNilaiList(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Gagal mengambil data nilai"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNilai();
  }, [fetchNilai]);

  return {
    nilaiList,
    loading,
    error,
    fetchNilai,
  };
}