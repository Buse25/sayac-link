export type MetaFieldKey = "primary" | "headline" | "description";

export const META_LIMITS: Record<MetaFieldKey, number> = {
  primary: 125, // yaygın öneri (genelde 125–150 bandı kullanılır)
  headline: 40, // sık kullanılan limit
  description: 30, // sık kullanılan limit
};

export type Status = "green" | "yellow" | "red";

export function getStatus(count: number, limit: number): Status {
  if (count > limit) return "red";
  const remaining = limit - count;
  if (remaining <= 20) return "yellow"; // sona yaklaştı
  return "green";
}

export function statusClasses(status: Status): {
  badge: string;
  border: string;
  bg: string;
} {
  switch (status) {
    case "green":
      return {
        badge: "bg-green-100 text-green-700",
        border: "border-green-200",
        bg: "bg-green-50/50",
      };
    case "yellow":
      return {
        badge: "bg-amber-100 text-amber-800",
        border: "border-amber-200",
        bg: "bg-amber-50/60",
      };
    case "red":
      return {
        badge: "bg-red-100 text-red-700",
        border: "border-red-200",
        bg: "bg-red-50/60",
      };
  }
}
