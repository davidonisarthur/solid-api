import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository";
import { describe, expect, it } from "vitest";
import { CreateGymUseCase } from "./create-gym";

describe("Create Gym Use Case", () => {
  it("should be able to create a gym", async () => {
    const gymsRepository = new InMemoryGymsRepository();
    const sut = new CreateGymUseCase(gymsRepository);

    const { gym } = await sut.execute({
      title: "JavaScript Gym",
      description: null,
      phone: "11999999999",
      latitude: -23.55052,
      longitude: -46.633308,
    });

    expect(gym.id).toEqual(expect.any(String));
    await expect(gymsRepository.findById(gym.id)).resolves.toEqual(gym);
  });
});
