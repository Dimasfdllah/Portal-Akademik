import { useState, useEffect, useCallback } from "react";
import studentProfileService from "../services/profile";

export default function useStudentProfile() {
  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await studentProfileService.getProfile();

      setProfile(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Gagal mengambil profil siswa"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return {
    profile,
    loading,
    error,
    fetchProfile,
  };
}