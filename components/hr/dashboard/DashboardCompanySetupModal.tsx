"use client";

import { m as motion, AnimatePresence } from "framer-motion";
import {
  Building,
  BriefcaseBusiness,
  Users,
  Layers,
  AlignLeft,
  Lock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Check,
  X,
  AlertCircle,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPortal } from "react-dom";
import { Company } from "@/types/main/company";
import { useCompanySetup } from "@/hooks/dashboard/hr/useCompanySetup";
import { COMPANY_SIZES, INDUSTRIES } from "@/constants/hr/dashboard";

interface Step {
  label: string;
  done?: boolean;
  active?: boolean;
}

const STEPS: Step[] = [
  { label: "Account", done: true },
  { label: "Companies", active: true },
  { label: "Completed" },
];

export default function CompanySetupModal({
  token,
  onDone,
}: {
  token: string;
  onDone: (c: Company) => void;
}) {
  const {
    form,
    loading,
    error,
    handleSubmit,
    handleNameChange,
    handleDescriptionChange,
    handleIndustryChange,
    handleSizeSelect,
  } = useCompanySetup({ token, onDone });

  const modalContent = (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "color-mix(in srgb, var(--c-ink) 75%, transparent)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          padding: "16px",
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title">
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          style={{
            position: "relative",
            background: "var(--c-surface)",
            border: "1px solid rgba(14,92,82,0.2)",
            borderRadius: "20px",
            padding: "24px",
            width: "100%",
            maxWidth: "460px",
          }}>
          {/* Close button */}
          <button
            type="button"
            title="Close modal"
            aria-label="Close company setup modal"
            style={{
              position: "absolute",
              top: "14px",
              right: "14px",
              width: "26px",
              height: "26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "8px",
              background: "color-mix(in srgb, var(--c-ink) 4%, transparent)",
              border: "1px solid rgba(14,92,82,0.1)",
              color: "var(--c-muted)",
              cursor: "pointer",
              transition: "all 0.15s",
            }}>
            <X size={13} aria-hidden="true" />
          </button>

          {/* Header row: icon + badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "14px",
            }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
                border: "1px solid rgba(14,92,82,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--c-pri)",
                flexShrink: 0,
              }}>
              <Building size={20} aria-hidden="true" />
            </div>
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "10px",
                  fontWeight: 500,
                  padding: "2px 8px",
                  borderRadius: "20px",
                  background: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
                  border: "1px solid rgba(14,92,82,0.25)",
                  color: "var(--c-pri)",
                  marginBottom: "4px",
                }}>
                <Sparkles size={10} aria-hidden="true" />
                Last step
              </div>
              <h2
                id="modal-title"
                style={{
                  fontSize: "18px",
                  fontWeight: 500,
                  color: "var(--c-ink2)",
                  letterSpacing: "-0.3px",
                  margin: 0,
                }}>
                Company Setup
              </h2>
            </div>
          </div>

          <p
            style={{
              fontSize: "12px",
              color: "var(--c-muted)",
              lineHeight: 1.5,
              marginBottom: "16px",
            }}>
            Complete your company profile to start using the dashboard fully.</p>

          {/* Steps */}
          <nav
            aria-label="Setup steps"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "18px",
            }}>
            {STEPS.map((s, i) => (
              <div key={s.label} style={{ display: "contents" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "11px",
                    fontWeight: 500,
                    color: s.active ? "var(--c-pri)" : "var(--c-muted)",
                    whiteSpace: "nowrap",
                  }}
                  aria-current={s.active ? "step" : undefined}>
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "9px",
                      border: `1px solid ${s.done || s.active ? "color-mix(in srgb, var(--c-pri) 45%, transparent)" : "color-mix(in srgb, var(--c-pri) 15%, transparent)"}`,
                      background:
                        s.done || s.active
                          ? "color-mix(in srgb, var(--c-pri) 15%, transparent)"
                          : "transparent",
                      color: s.done || s.active ? "var(--c-pri)" : "var(--c-muted)",
                    }}>
                    {s.done ? <Check size={9} aria-hidden="true" /> : i + 1}
                  </div>
                  {s.label}
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    style={{
                      flex: 1,
                      height: "1px",
                      background: "color-mix(in srgb, var(--c-pri) 10%, transparent)",
                    }}
                  />
                )}
              </div>
            ))}
          </nav>

          {/* Fields */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginBottom: "14px",
            }}>
            {/* Company name */}
            <div>
              <label
                htmlFor="company-name"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "10px",
                  fontWeight: 500,
                  color: "var(--c-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "5px",
                }}>
                <Building size={11} aria-hidden="true" />
                Company Name{" "}
                <span style={{ color: "var(--c-bad)" }} aria-hidden="true">
                  *
                </span>
              </label>
              <div style={{ position: "relative" }}>
                <BriefcaseBusiness
                  size={14}
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--c-muted)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  id="company-name"
                  type="text"
                  name="company_name"
                  title="Company name"
                  placeholder="Acme Technologies Inc."
                  autoComplete="organization"
                  required
                  aria-required="true"
                  aria-label="Company name (required)"
                  maxLength={150}
                  value={form.name}
                  onChange={handleNameChange}
                  style={{
                    width: "100%",
                    background: "color-mix(in srgb, var(--c-ink) 3%, transparent)",
                    border: "1px solid rgba(14,92,82,0.15)",
                    borderRadius: "10px",
                    padding: "9px 12px 9px 36px",
                    fontSize: "13px",
                    color: "var(--c-ink2)",
                    outline: "none",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            </div>

            {/* Company size chips */}
            <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
              <legend
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "10px",
                  fontWeight: 500,
                  color: "var(--c-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "6px",
                }}>
                <Users size={11} aria-hidden="true" />
                Team Size
              </legend>
              <div
                style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}
                role="group"
                aria-label="Select team size">
                {COMPANY_SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    title={`Select team size: ${size} employees`}
                    onClick={() => handleSizeSelect(size)}
                    style={{
                      padding: "5px 12px",
                      borderRadius: "20px",
                      fontSize: "11px",
                      fontWeight: 500,
                      border: `1px solid ${form.company_size === size ? "color-mix(in srgb, var(--c-pri) 45%, transparent)" : "color-mix(in srgb, var(--c-pri) 15%, transparent)"}`,
                      background:
                        form.company_size === size
                          ? "color-mix(in srgb, var(--c-pri) 12%, transparent)"
                          : "transparent",
                      color: form.company_size === size ? "var(--c-pri)" : "var(--c-muted)",
                      cursor: "pointer",
                      transition: "all 0.15s",
                      fontFamily: "inherit",
                    }}>
                    {size}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Industry */}
            <div>
              <label
                htmlFor="company-industry"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "10px",
                  fontWeight: 500,
                  color: "var(--c-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "5px",
                }}>
                <Layers size={11} aria-hidden="true" />
                Industri
              </label>
              <div style={{ position: "relative" }}>
                <select
                  id="company-industry"
                  name="industry"
                  title="Select company industry"
                  aria-label="Company industry"
                  value={form.industry}
                  onChange={handleIndustryChange}
                  style={{
                    width: "100%",
                    background: "color-mix(in srgb, var(--c-ink) 3%, transparent)",
                    border: "1px solid rgba(14,92,82,0.15)",
                    borderRadius: "10px",
                    padding: "9px 34px 9px 12px",
                    fontSize: "13px",
                    color: form.industry ? "var(--c-ink2)" : "var(--c-muted)",
                    outline: "none",
                    appearance: "none",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}>
                  <option value="" disabled>
                    Select industry...
                  </option>
                  {INDUSTRIES.map((ind) => (
                    <option
                      key={ind}
                      value={ind}
                      style={{ background: "var(--c-surface)", color: "var(--c-ink2)" }}>
                      {ind}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--c-muted)",
                    pointerEvents: "none",
                  }}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="company-description"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "10px",
                  fontWeight: 500,
                  color: "var(--c-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "5px",
                }}>
                <AlignLeft size={11} aria-hidden="true" />
                Short Description
              </label>
              <textarea
                id="company-description"
                name="description"
                title="Short company description (max 200 characters)"
                placeholder="Tell us a bit about your company..."
                aria-label="Short company description"
                aria-describedby="desc-char-count"
                rows={2}
                maxLength={200}
                value={form.description}
                onChange={handleDescriptionChange}
                style={{
                  width: "100%",
                  background: "color-mix(in srgb, var(--c-ink) 3%, transparent)",
                  border: "1px solid rgba(14,92,82,0.15)",
                  borderRadius: "10px",
                  padding: "9px 12px",
                  fontSize: "13px",
                  color: "var(--c-ink2)",
                  outline: "none",
                  resize: "none",
                  lineHeight: 1.5,
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
              <p
                id="desc-char-count"
                aria-live="polite"
                style={{
                  fontSize: "10px",
                  color: "var(--c-muted)",
                  textAlign: "right",
                  marginTop: "3px",
                }}>
                {form.description.length} / 200
              </p>
            </div>
          </div>

          {/* Privacy note — compact */}
          <div
            role="note"
            aria-label="Privacy information"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "color-mix(in srgb, var(--c-pri) 5%, transparent)",
              border: "1px solid rgba(14,92,82,0.15)",
              borderRadius: "8px",
              padding: "8px 12px",
              marginBottom: "14px",
            }}>
            <Lock
              size={12}
              aria-hidden="true"
              style={{ color: "var(--c-pri)", flexShrink: 0 }}
            />
            <p
              style={{
                fontSize: "11px",
                color: "var(--c-muted)",
                lineHeight: 1.4,
                margin: 0,
              }}>
              This data is only used to personalize the dashboard and is not shared with third parties.</p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              aria-live="assertive"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--c-bad)",
                fontSize: "12px",
                marginBottom: "12px",
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.2)",
                borderRadius: "8px",
                padding: "7px 10px",
              }}>
              <AlertCircle size={13} aria-hidden="true" />
              {error}
            </div>
          )}

          {/* Actions */}
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              title="Go back to previous step"
              aria-label="Go back to previous step"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                padding: "10px 16px",
                borderRadius: "10px",
                fontSize: "13px",
                color: "var(--c-muted)",
                border: "1px solid rgba(14,92,82,0.2)",
                background: "transparent",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.15s",
                flexShrink: 0,
              }}>
              <ArrowLeft size={13} aria-hidden="true" />
              Back
            </button>
            <Button
              type="button"
              title="Save company details and start using the dashboard"
              aria-label="Save and start using the dashboard"
              disabled={loading}
              onClick={handleSubmit}
              style={{
                flex: 1,
                background: "linear-gradient(135deg, #037f4c, #0E5C52)",
                border: "none",
                borderRadius: "10px",
                padding: "10px 16px",
                fontSize: "13px",
                fontWeight: 500,
                color: "#fff",
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                opacity: loading ? 0.7 : 1,
                transition: "opacity 0.15s",
                fontFamily: "inherit",
              }}>
              {loading ? (
                <>
                  <Loader2
                    size={14}
                    aria-hidden="true"
                    className="animate-spin"
                  />
                  Menyimpan...
                </>
              ) : (
                <>
                  Start Using the Dashboard
                  <ArrowRight size={14} aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );

  if (typeof window === "undefined") return null;
  return createPortal(modalContent, document.body);
}
