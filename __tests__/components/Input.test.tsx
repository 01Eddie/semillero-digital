import { render, screen } from "@testing-library/react";
import Input from "@/components/Input";
import userEvent from "@testing-library/user-event";

describe("Input component con user-event", () => {
  it("renderiza correctamente con placeholder", () => {
    render(<Input placeholder="Buscar..." />);
    const input = screen.getByPlaceholderText("Buscar...");
    expect(input).toBeInTheDocument();
  });

  it("permite escribir texto con user-event", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(<Input placeholder="Escribe algo" onChange={handleChange} />);

    const input = screen.getByPlaceholderText("Escribe algo");

    await user.type(input, "Hola Mundo");

    // Verifica que se escribió el texto correctamente
    expect(input).toHaveValue("Hola Mundo");

    // Verifica que el onChange fue llamado por cada carácter
    expect(handleChange).toHaveBeenCalledTimes("Hola Mundo".length);
  });

  it("permite borrar texto", async () => {
    const user = userEvent.setup();
    render(<Input defaultValue="Texto inicial" />);
    const input = screen.getByDisplayValue("Texto inicial");

    await user.clear(input);

    expect(input).toHaveValue("");
  });

  it("acepta una clase personalizada", () => {
    render(<Input className="input-custom" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveClass("input-custom");
  });
});
