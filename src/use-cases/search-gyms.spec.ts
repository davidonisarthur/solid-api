import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository";
import { beforeEach, describe, expect, it } from "vitest";
import { SearchGymsUseCase } from "./search-gyms";

describe("Search Gyms Use Case", () => {
  let gymsRepository: InMemoryGymsRepository;
  let sut: SearchGymsUseCase;

  const createGym = (title: string) =>
    gymsRepository.create({
      title,
      description: null,
      phone: null,
      latitude: "0",
      longitude: "0",
    });

  beforeEach(() => {
    gymsRepository = new InMemoryGymsRepository();
    sut = new SearchGymsUseCase(gymsRepository);
  });

  it("should find gyms by part of the name, ignoring case", async () => {
    await createGym("JavaScript Gym");
    await createGym("TypeScript Gym");

    const { gyms } = await sut.execute({ query: "javascript", page: 1 });

    expect(gyms.map((gym) => gym.title)).toEqual(["JavaScript Gym"]);
  });

  it("should paginate with 20 gyms per page", async () => {
    for (let i = 1; i <= 22; i++) {
      await createGym(`Gym ${String(i).padStart(2, "0")}`);
    }

    const { gyms } = await sut.execute({ query: "gym", page: 2 });

    expect(gyms.map((gym) => gym.title)).toEqual(["Gym 21", "Gym 22"]);
  });
});
