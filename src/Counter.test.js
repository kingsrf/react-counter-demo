import { render, screen, fireEvent, act } from "@testing-library/react";
import Counter from "./Counter";

jest.useFakeTimers();

describe("Counter Component", () => {
  test("Increment button increases count by 1", () => {
    render(<Counter />);
    const button = screen.getByText("Increment");
    fireEvent.click(button);
    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });

  test("Increment After Delay increases count by 1 after 2 seconds", () => {
    render(<Counter />);
    const button = screen.getByText("Increment After Delay");
    fireEvent.click(button);

    // Fast-forward 2 seconds
    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });

  test("Increment Twice button demonstrates batching (count may not increase by 2)", () => {
    render(<Counter />);
    const button = screen.getByText("Increment Twice");
    fireEvent.click(button);
    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  });

  test("Correct Increment Twice button correctly increments count by 2", () => {
    render(<Counter />);
    const button = screen.getByText("Correct Increment Twice");
    fireEvent.click(button);
    expect(screen.getByText("Count: 2")).toBeInTheDocument();
  });

  // Edge Cases
  test("Count can go from 0 to 0 if no buttons clicked", () => {
    render(<Counter />);
    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });

  test("Increment After Delay does not increment before 2 seconds", () => {
    render(<Counter />);
    const button = screen.getByText("Increment After Delay");
    fireEvent.click(button);

    // Check before 2 seconds
    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(screen.getByText("Count: 0")).toBeInTheDocument();
  });

  test("Multiple clicks of Correct Increment Twice accumulates properly", () => {
    render(<Counter />);
    const button = screen.getByText("Correct Increment Twice");
    fireEvent.click(button);
    fireEvent.click(button);
    expect(screen.getByText("Count: 4")).toBeInTheDocument();
  });
});
