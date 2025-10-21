/* eslint-disable react/display-name */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable jsx-a11y/alt-text */

import { render, screen } from "@testing-library/react";
import StoryCard from "@/modules/StoryCard";

jest.mock("next/image", () => {
  const MockImage = (props: any) => <img {...props} />;
  MockImage.displayName = "MockNextImage";

  return MockImage;
});

describe("StoryCard Component", () => {
  const mockStory = {
    index: 10,
    canonical_url: "/deporte-total/futbol-peruano/test-noticia",
    headlines__basic: "Título de prueba",
    subheadlines__basic: "Subtítulo de prueba",
  };

  it("renderiza el título, subtítulo y enlace correctamente", () => {
    render(<StoryCard {...mockStory} />);

    // Verifica título
    expect(screen.getByText("Título de prueba")).toBeInTheDocument();

    // Verifica subtítulo
    expect(screen.getByText("Subtítulo de prueba")).toBeInTheDocument();

    // Verifica enlace completo
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute(
      "href",
      "https://elcomercio.pe/deporte-total/futbol-peruano/test-noticia"
    );
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renderiza la imagen con el src y alt correctos", () => {
    render(<StoryCard {...mockStory} />);

    const image = screen.getByRole("img");

    expect(image).toHaveAttribute("src", "https://picsum.photos/id/10/450/300");
    expect(image).toHaveAttribute("alt", "Título de prueba");
  });
});
