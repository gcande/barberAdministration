import { useEffect, useState } from "react";
import { landingDefaults } from "../data/landingDefaults";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

export function useLandingContent() {
  const [content, setContent] = useState(landingDefaults);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadContent() {
      if (!isSupabaseConfigured) {
        setLoading(false);
        return;
      }

      const { data, error: requestError } = await supabase
        .from("landing_sections")
        .select("section_key, content")
        .order("section_key", { ascending: true });

      if (!mounted) return;

      if (requestError) {
        setError(requestError.message);
        setLoading(false);
        return;
      }

      const remoteContent = data.reduce(
        (acc, section) => ({
          ...acc,
          [section.section_key]: section.content,
        }),
        landingDefaults,
      );

      setContent(remoteContent);
      setLoading(false);
    }

    loadContent();

    return () => {
      mounted = false;
    };
  }, []);

  return { content, loading, error };
}
