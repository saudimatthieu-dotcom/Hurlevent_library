import { notifyNewReservation } from "./notify";

const mockFetch = jest.fn();

const reservation = {
  isbn: "9782070360024",
  title: "L’Étranger",
  author: "Albert Camus",
  customerName: "Camille",
  phone: "06 12 34 56 78",
  email: "camille@example.com",
};

beforeEach(() => {
  mockFetch.mockReset();
  global.fetch = mockFetch as unknown as typeof fetch;
  process.env.RESEND_API_KEY = "re_test";
  process.env.RESERVATION_EMAIL_TO = "shop@example.com";
  process.env.RESERVATION_EMAIL_FROM = "site@example.com";
});

describe("notifyNewReservation", () => {
  it("sends the reservation to the shop, with the customer as reply-to", async () => {
    mockFetch.mockResolvedValueOnce({ ok: true });

    expect(await notifyNewReservation(reservation)).toBe(true);

    const [url, options] = mockFetch.mock.calls[0];
    const body = JSON.parse(options.body);
    expect(url).toBe("https://api.resend.com/emails");
    expect(options.headers.Authorization).toBe("Bearer re_test");
    expect(body.to).toEqual(["shop@example.com"]);
    expect(body.reply_to).toBe("camille@example.com");
    expect(body.text).toContain("06 12 34 56 78");
  });

  it("sends nothing when the email isn't configured", async () => {
    delete process.env.RESEND_API_KEY;

    expect(await notifyNewReservation(reservation)).toBe(false);
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("throws when Resend refuses, so the route can log it", async () => {
    mockFetch.mockResolvedValueOnce({ ok: false, status: 403, text: async () => "domain not verified" });

    await expect(notifyNewReservation(reservation)).rejects.toThrow("Resend answered 403");
  });
});
