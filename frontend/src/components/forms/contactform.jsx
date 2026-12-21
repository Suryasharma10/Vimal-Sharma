import { useState } from "react";

const whatsappNumber = "917307717828";

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const indianUnionTerritories = [
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const infrastructureTypes = [
  "Residential",
  "Commercial",
  "Roads and highways",
  "Bridges",
  "Water and sewerage",
  "Other",
];

export default function ContactForm() {
  const [phone, setPhone] = useState("");
  const [messageText, setMessageText] = useState("");
  const messageWordCount = messageText.trim()
    ? messageText.trim().split(/\s+/).length
    : 0;

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const message = formData.get("message").toString();
    const whatsappMessage = [
      "New project inquiry",
      `Name: ${formData.get("name")}`,
      `State: ${formData.get("state")}`,
      `City: ${formData.get("city")}`,
      `Contact number: ${formData.get("phone")}`,
      `Address: ${formData.get("address")}`,
      `Infrastructure type: ${formData.get("infrastructureType")}`,
      `Email: ${formData.get("email")}`,
      `Message: ${message}`,
    ].join("\n");
    const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.location.assign(link);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <form onSubmit={handleSubmit} className="contact-form grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Name
          <input
            name="name"
            autoComplete="name"
            required
            className="rounded-md border border-stone-300 bg-transparent px-3 py-2.5 font-normal outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-transparent dark:text-stone-100 dark:focus:border-amber-400"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium">
          State
          <select
            name="state"
            autoComplete="address-level1"
            required
            className="rounded-md border border-stone-300 bg-transparent px-3 py-2.5 font-normal outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-transparent dark:text-stone-100 dark:focus:border-amber-400"
            defaultValue=""
          >
            <option value="" disabled>
              Select a state or union territory
            </option>
            <optgroup label="States">
              {indianStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </optgroup>
            <optgroup label="Union territories">
              {indianUnionTerritories.map((territory) => (
                <option key={territory} value={territory}>
                  {territory}
                </option>
              ))}
            </optgroup>
          </select>
        </label>

        <label className="grid gap-2 text-sm font-medium">
          City
          <input
            name="city"
            autoComplete="address-level2"
            required
            className="rounded-md border border-stone-300 bg-transparent px-3 py-2.5 font-normal outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-transparent dark:text-stone-100 dark:focus:border-amber-400"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Contact number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            minLength={10}
            maxLength={10}
            title="Enter exactly 10 digits."
            value={phone}
            onChange={(event) =>
              setPhone(event.currentTarget.value.replace(/\D/g, "").slice(0, 10))
            }
            required
            className="rounded-md border border-stone-300 bg-transparent px-3 py-2.5 font-normal outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-transparent dark:text-stone-100 dark:focus:border-amber-400"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="rounded-md border border-stone-300 bg-transparent px-3 py-2.5 font-normal outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-transparent dark:text-stone-100 dark:focus:border-amber-400"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Address
          <textarea
            name="address"
            autoComplete="street-address"
            rows="2"
            required
            className="resize-y rounded-md border border-stone-300 bg-transparent px-3 py-2.5 font-normal outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-transparent dark:text-stone-100 dark:focus:border-amber-400"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Infrastructure type
          <select
            name="infrastructureType"
            required
            defaultValue=""
            className="rounded-md border border-stone-300 bg-transparent px-3 py-2.5 font-normal outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-transparent dark:text-stone-100 dark:focus:border-amber-400"
          >
            <option value="" disabled>
              Select a project type
            </option>
            {infrastructureTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Message
          <textarea
            name="message"
            rows="5"
            value={messageText}
            aria-describedby="message-word-count"
            onChange={(event) => {
              const value = event.currentTarget.value;
              const wordCount = value.trim()
                ? value.trim().split(/\s+/).length
                : 0;
              setMessageText(value);
              event.currentTarget.setCustomValidity(
                wordCount > 500 ? "Message must be 500 words or fewer." : "",
              );
            }}
            required
            className="resize-y rounded-md border border-stone-300 bg-transparent px-3 py-2.5 font-normal outline-none focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-transparent dark:text-stone-100 dark:focus:border-amber-400"
          />
          <span id="message-word-count" className="text-xs font-normal text-stone-500 dark:text-stone-400">
            {messageWordCount} / 500 words
          </span>
        </label>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="rounded-md bg-amber-800 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
          >
            Send directly to WhatsApp
          </button>
        </div>
      </form>

      <aside className="h-fit rounded-lg bg-transparent p-6 dark:bg-transparent">
        <h2 className="text-lg font-semibold">Prefer to call?</h2>
        <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-stone-300">
          Call directly to discuss your project.
        </p>
        <a
          href="tel:+917307717828"
          className="mt-4 inline-flex rounded-md border border-stone-300 bg-transparent px-4 py-2.5 text-sm font-semibold text-stone-900 hover:border-amber-800 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800 dark:border-stone-700 dark:bg-transparent dark:text-stone-100 dark:hover:border-amber-400 dark:hover:text-amber-400 dark:focus-visible:outline-amber-400"
        >
          Call
        </a>
      </aside>
    </div>
  );
}
