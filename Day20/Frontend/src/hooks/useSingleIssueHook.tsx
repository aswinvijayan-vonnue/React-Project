import { useState, useEffect } from "react";
import type { IssueDataType } from "../components/issueCard/issueCardContainer";
import { getIssueById } from "../api/issueApi";

const useIssue = (issueId: string) => {
  const [issue, setIssue] = useState<IssueDataType | null>();
  const [error, setError] = useState<string | null>();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!issueId) return;
    const controller = new AbortController();
    async function fetchIssue() {
      setError(null);
      setIsLoading(true);
      try {
        const data = await getIssueById(issueId, controller.signal);
        setIssue(data);
      } catch (err) {
        if (err instanceof Error) {
          if (err.name === "AbortError") return;
          else setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
    }
    fetchIssue();
    return () => controller.abort();
  }, [issueId]);
  return { issue, error, isLoading };
};

export default useIssue;
