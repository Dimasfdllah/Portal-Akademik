import { useState, useEffect, useCallback } from "react";
import studentAttendanceService from "../services/studentAttendanceService";

export default function useStudentAttendance() {
  const [attendanceList, setAttendanceList] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const fetchAttendance = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await studentAttendanceService.getMyAttendance();

      setAttendanceList(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Gagal mengambil data absensi"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  return {
    attendanceList,
    loading,
    error,
    fetchAttendance,
  };
}