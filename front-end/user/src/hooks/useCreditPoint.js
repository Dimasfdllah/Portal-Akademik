import { useState, useEffect, useCallback } from "react";

import studentCreditPointService from "../services/creditPointService";

export function useStudentCreditPoint() {
  const [creditPoints, setCreditPoints] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  const fetchMyCreditPoints = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await studentCreditPointService.getMyCreditPoints();

      setCreditPoints(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Gagal mengambil data credit point",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyCreditPoints();
  }, [fetchMyCreditPoints]);

  const totalPoint = creditPoints.reduce((sum, item) => sum + item.poin, 0);

  return {
    creditPoints,
    totalPoint,

    loading,
    error,

    fetchMyCreditPoints,
  };
}

export default useStudentCreditPoint;
