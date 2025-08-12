export type User = {
  id: string;
  name: string;
  role: "passenger" | "driver" | "admin";
  email: string;
  defaultPickup?: string;
  defaultDropoff?: string;
};

export type RideRequest = {
  id: string;
  passengerId: string;
  pickup: string;
  dropoff: string;
  status: "pending" | "matched" | "in_progress" | "completed" | "cancelled";
  driverId?: string;
  cost?: number;
};

export type Rating = {
  rideId: string;
  passengerId: string;
  driverId: string;
  stars: number;
  comment?: string;
};