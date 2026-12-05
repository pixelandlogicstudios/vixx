import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  buildEnquiry,
  business,
  cakeSizes,
  formatDate,
  occasions,
  resolveInterest,
  todayISO,
  whatsappUrl,
} from "../data";
import { usePageTitle } from "../usePageTitle";
import PageIntro from "../components/PageIntro";
import { WhatsAppIcon } from "../components/Icons";

const empty = {
  name: "",
  phone: "",
  email: "",
  occasion: "",
  date: "",
  size: "",
  flavour: "",
  design: "",
};

const fieldOrder = ["name", "phone", "email", "occasion", "date", "size", "flavour", "design"];

export default function CustomOrder() {
  usePageTitle("Custom orders · Vixx Cakes");
  const [params] = useSearchParams();
  const interest = useMemo(
    () => resolveInterest(params.get("interest") || ""),
    [params],
  );
  const [values, setValues] = useState(() => ({
    ...empty,
    occasion: interest?.occasion || "",
  }));
  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState("");
  const [readyUrl, setReadyUrl] = useState("");
  const minDate = todayISO();

  function update(id, value) {
    setValues((current) => ({ ...current, [id]: value }));
    setErrors((current) => {
      if (!current[id]) return current;
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    const digits = values.phone.replace(/\D/g, "");
    if (!values.phone.trim()) next.phone = "Please add a phone number.";
    else if (digits.length < 9) next.phone = "Please check the phone number.";
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please check the email address, or leave it blank.";
    }
    if (!values.occasion) next.occasion = "Please choose an occasion.";
    if (!values.date) next.date = "Please choose a preferred date.";
    else if (values.date < minDate) next.date = "Choose today or a later date.";
    if (!values.size) next.size = "Please choose a cake size.";
    if (!values.flavour.trim()) {
      next.flavour = "Please add a flavour, or write “not sure yet”.";
    }
    if (!values.design.trim()) {
      next.design = "Please describe the cake you have in mind.";
    } else if (values.design.trim().length < 8) {
      next.design = "Add a little more detail so the enquiry is useful.";
    }
    return next;
  }

  function onSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = fieldOrder.find((id) => next[id]);
      document.getElementById(first)?.focus();
      return;
    }
    const message = buildEnquiry({
      interest: interest?.name || "",
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      occasion: values.occasion,
      dateLabel: formatDate(values.date),
      size: values.size,
      flavour: values.flavour.trim(),
      design: values.design.trim(),
      hasImage: Boolean(fileName),
    });
    const url = whatsappUrl(message);
    setReadyUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <PageIntro eyebrow="Custom orders" title="Tell us about the cake.">
        <p>
          The form prepares a WhatsApp message for {business.phoneDisplay}. It does not reserve a date, take payment, or confirm an order.
        </p>
      </PageIntro>

      <div className="wrap order-layout" data-reveal>
        <aside className="order-aside">
          {interest && (
            <p className="interest-banner">
              You are enquiring about <strong>{interest.name}</strong>.
            </p>
          )}
          <ol className="order-steps">
            <li>
              <span>01</span>
              Add the occasion, date, size, flavour, and a short description.
            </li>
            <li>
              <span>02</span>
              WhatsApp opens with the message ready for you to review and send.
            </li>
            <li>
              <span>03</span>
              Vixx Cakes replies to talk through availability and price.
            </li>
          </ol>
          <p className="aside-note">
            Prefer to write it yourself?{" "}
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              Message WhatsApp directly
            </a>
            .
          </p>
        </aside>

        <div className="order-panel">
          {readyUrl ? (
            <div className="form-success" role="status">
              <h2>Your enquiry is ready to send.</h2>
              <p>
                WhatsApp should have opened with the details filled in. If it did not, use the button below. Sending the message does not confirm an order. Vixx Cakes will reply to discuss it.
              </p>
              {fileName && (
                <p>
                  Your reference image, {fileName}, stayed on this device. Attach it in the WhatsApp chat after the message opens.
                </p>
              )}
              <div className="hero-actions">
                <a className="btn btn-solid" href={readyUrl} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Open WhatsApp
                </a>
                <button type="button" className="btn btn-line" onClick={() => setReadyUrl("")}>
                  Edit the details
                </button>
              </div>
            </div>
          ) : (
            <form className="order-form" noValidate onSubmit={onSubmit}>
              {Object.keys(errors).length > 0 && (
                <div className="form-errors" role="alert">
                  Please check the highlighted fields before preparing the message.
                </div>
              )}
              <div className="form-grid">
                <Field
                  id="name"
                  label="Your name"
                  required
                  error={errors.name}
                  value={values.name}
                  onChange={(value) => update("name", value)}
                  autoComplete="name"
                />
                <Field
                  id="phone"
                  label="Phone number"
                  required
                  error={errors.phone}
                  value={values.phone}
                  onChange={(value) => update("phone", value)}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="02X XXX XXXX"
                />
                <Field
                  id="email"
                  label="Email"
                  optional
                  className="span-2"
                  error={errors.email}
                  value={values.email}
                  onChange={(value) => update("email", value)}
                  autoComplete="email"
                  type="email"
                  hint="Optional. Add it if you would like a reply by email as well."
                />
                <SelectField
                  id="occasion"
                  label="Occasion"
                  required
                  error={errors.occasion}
                  value={values.occasion}
                  onChange={(value) => update("occasion", value)}
                  options={occasions}
                  placeholder="Select an occasion"
                />
                <Field
                  id="date"
                  label="Preferred date"
                  required
                  error={errors.date}
                  value={values.date}
                  onChange={(value) => update("date", value)}
                  type="date"
                  min={minDate}
                  hint="Delivery or pickup. A preferred date is a request, not a reservation."
                />
                <SelectField
                  id="size"
                  label="Cake size"
                  required
                  error={errors.size}
                  value={values.size}
                  onChange={(value) => update("size", value)}
                  options={cakeSizes}
                  placeholder="Select a size"
                />
                <Field
                  id="flavour"
                  label="Flavour"
                  required
                  error={errors.flavour}
                  value={values.flavour}
                  onChange={(value) => update("flavour", value)}
                  placeholder="Or write “not sure yet”"
                />
                <div className={`field span-2${errors.design ? " has-error" : ""}`}>
                  <label htmlFor="design">
                    Design description <span className="req">Required</span>
                  </label>
                  <textarea
                    id="design"
                    name="design"
                    rows="5"
                    maxLength={600}
                    required
                    value={values.design}
                    aria-invalid={Boolean(errors.design)}
                    aria-describedby={errors.design ? "design-error" : "design-hint"}
                    onChange={(event) => update("design", event.target.value)}
                    placeholder="Colours, wording, theme, and anything that matters for the day."
                  />
                  <p id="design-hint" className="hint">
                    {values.design.length} / 600
                  </p>
                  {errors.design && (
                    <p id="design-error" className="error">
                      {errors.design}
                    </p>
                  )}
                </div>
                <div className="field span-2">
                  <span className="label-text" id="reference-label">
                    Reference image <span className="opt">Optional</span>
                  </span>
                  <div className="file-field">
                    <input
                      id="reference"
                      className="file-input"
                      type="file"
                      accept="image/*"
                      aria-label="Reference image, optional"
                      aria-describedby="reference-hint"
                      onChange={(event) => setFileName(event.target.files?.[0]?.name || "")}
                    />
                    <label htmlFor="reference">
                      <span>{fileName || "Add a reference image"}</span>
                    </label>
                  </div>
                  <p id="reference-hint" className="hint">
                    The photo is not uploaded. After WhatsApp opens, you can send it in the chat.
                  </p>
                </div>
              </div>
              <button className="btn btn-solid submit" type="submit">
                <WhatsAppIcon />
                Continue on WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

function describedBy(id, error, hint) {
  return [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  required,
  optional,
  hint,
  className = "",
  type = "text",
  ...props
}) {
  return (
    <div className={`field${className ? ` ${className}` : ""}${error ? " has-error" : ""}`}>
      <label htmlFor={id}>
        {label} {required && <span className="req">Required</span>}
        {optional && <span className="opt">Optional</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      />
      {hint && (
        <p id={`${id}-hint`} className="hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="error">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({ id, label, value, onChange, error, options, placeholder }) {
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label htmlFor={id}>
        {label} <span className="req">Required</span>
      </label>
      <select
        id={id}
        name={id}
        value={value}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="error">
          {error}
        </p>
      )}
    </div>
  );
}
