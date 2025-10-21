import { fireEvent, render, screen } from "@testing-library/react";
import Page from "@/app/page";

jest.mock("@/app/data.json", () => {
  return Array.from({ length: 15 }, (_, i) => ({
    subheadlines: {
      basic: `Subheadline de la noticia ${i + 1}`,
    },
    headlines: {
      basic: `Noticia ${i + 1}`,
    },
    canonical_url: `/noticia-${i + 1}`,
    _id: `${i + 1}`,
    index: i,
  }));
});

jest.mock("@/hooks/useDebounce", () => ({
  __esModule: true,
  default: (value: string) => value,
}));

jest.mock("@/hooks/useInfiniteScroll", () => ({
  __esModule: true,
  default: () => ({ triggerRef: { current: null } }),
}));

describe("Page Component", () => {
  it("renderiza el título y el input", () => {
    render(<Page />);
    expect(screen.getByText(/Semillero Digital/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Buscar.../i)).toBeInTheDocument();
  });

  it("muestra las noticias iniciales", () => {
    render(<Page />);
    expect(screen.getByText("Noticia 1")).toBeInTheDocument();
    expect(screen.getByText("Noticia 2")).toBeInTheDocument();
  });

  it("filtra las noticias según el término de búsqueda", () => {
    render(<Page />);
    const input = screen.getByPlaceholderText(/Buscar.../i);
    fireEvent.change(input, { target: { value: "3" } });
    expect(screen.getByText("Noticia 3")).toBeInTheDocument();
    expect(screen.queryByText("Noticia 1")).not.toBeInTheDocument();
  });

  it("muestra el loader cuando hay más datos", () => {
    render(<Page />);
    expect(screen.getByText(/Cargando más datos.../i)).toBeInTheDocument();
  });

  it("espera 3 segundos antes de aplicar la búsqueda (mockeado instantáneo)", () => {
    render(<Page />);
    const input = screen.getByPlaceholderText(/Buscar.../i);
    fireEvent.change(input, { target: { value: "2" } });

    expect(screen.getByText("Noticia 2")).toBeInTheDocument();
  });
});
