import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Rating } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllRatings() {
  const { actor, isFetching } = useActor();
  return useQuery<Rating[]>({
    queryKey: ["ratings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRatings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAverageRating() {
  const { actor, isFetching } = useActor();
  return useQuery<number>({
    queryKey: ["averageRating"],
    queryFn: async () => {
      if (!actor) return 0;
      return actor.getAverageRating();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitMessage() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      message,
    }: { name: string; message: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.submitMessage(name, message);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["messages"] });
    },
  });
}

export function useSubmitRating() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      stars,
      name,
      comment,
    }: {
      stars: bigint;
      name: string;
      comment: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.submitRating(stars, name, comment);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ratings"] });
      qc.invalidateQueries({ queryKey: ["averageRating"] });
    },
  });
}
