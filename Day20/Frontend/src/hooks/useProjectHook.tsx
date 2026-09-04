import { useState, useEffect } from "react";
import { getAllProjects } from "../api/projectApi";
import type { ProjectRenderType } from "../types/types";

const useProject = () => {
  const [projects, setProjects] = useState<ProjectRenderType[]>([]);
  const [error, setErrors] = useState<string | null>();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchProjects() {
      setIsLoading(true);
      setErrors(null);
      try {
        const data = await getAllProjects(controller.signal);
        setProjects(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError")
          setIsLoading(false);
        else if (err instanceof Error) setErrors(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProjects();
    return () => controller.abort();
  }, []);
  return { projects, error, isLoading };
};

export default useProject;
