import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository";
import { describe, expect, it } from "vitest";
import { FetchNearbyGymsUseCase } from "./fetch-nearby-gyms";

describe("Fetch Nearby Gyms Use Case", () => {
  it("should return only gyms within 10 km, closest first", async () => {
    const gymsRepository = new InMemoryGymsRepository();
    const sut = new FetchNearbyGymsUseCase(gymsRepository);

    // 0.01 grau de latitude ~ 1,1 km
    for (const [title, latitude] of [
      ["5 km", "0.045"],
      ["11 km", "0.1"],
      ["1 km", "0.01"],
    ] as const) {
      await gymsRepository.create({
        title,
        description: null,
        phone: null,
        latitude,
        longitude: "0",
      });
    }

    const { gyms } = await sut.execute({
      userLatitude: 0,
      userLongitude: 0,
      page: 1,
    });

    expect(gyms.map((gym) => gym.title)).toEqual(["1 km", "5 km"]);
  });
});
