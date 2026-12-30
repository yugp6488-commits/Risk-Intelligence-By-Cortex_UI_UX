"use client";

import {
  memo,
  ReactNode,
  useState,
  ChangeEvent,
  FormEvent,
  useEffect,
  useRef,
  forwardRef,
} from "react";
import {
  motion,
  useAnimation,
  useInView,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import { Eye, EyeOff } from "lucide-react";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

// ==================== Input Component ====================

const Input = memo(
  forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
    function Input({ className, type, ...props }, ref) {
      const radius = 110;
      const [visible, setVisible] = useState(false);

      const mouseX = useMotionValue(0);
      const mouseY = useMotionValue(0);

      function handleMouseMove({
        currentTarget,
        clientX,
        clientY,
      }: React.MouseEvent<HTMLDivElement>) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
      }

      return (
        <motion.div
          style={{
            background: useMotionTemplate`
              radial-gradient(
                ${visible ? radius + "px" : "0px"} circle at ${mouseX}px ${mouseY}px,
                var(--brand),
                transparent 80%
              )
            `,
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setVisible(true)}
          onMouseLeave={() => setVisible(false)}
          className="group/input rounded-lg p-[2px] transition duration-300"
        >
          <input
            type={type}
            className={cn(
              "shadow-input flex h-10 w-full rounded-md border-none bg-muted/60 px-3 py-2 text-sm text-foreground transition duration-300 placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-border disabled:cursor-not-allowed disabled:opacity-50",
              className,
            )}
            ref={ref}
            {...props}
          />
        </motion.div>
      );
    },
  ),
);

Input.displayName = "Input";

// ==================== BoxReveal Component ====================

type BoxRevealProps = {
  children: ReactNode;
  width?: string;
  boxColor?: string;
  duration?: number;
  overflow?: string;
  position?: string;
  className?: string;
};

const BoxReveal = memo(function BoxReveal({
  children,
  width = "fit-content",
  boxColor,
  duration,
  overflow = "hidden",
  position = "relative",
  className,
}: BoxRevealProps) {
  const mainControls = useAnimation();
  const slideControls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      slideControls.start("visible");
      mainControls.start("visible");
    } else {
      slideControls.start("hidden");
      mainControls.start("hidden");
    }
  }, [isInView, mainControls, slideControls]);

  return (
    <div
      ref={ref}
      style={{
        position: position as
          | "relative"
          | "absolute"
          | "fixed"
          | "sticky"
          | "static",
        width,
        overflow,
      }}
      className={className}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={mainControls}
        transition={{
          duration: duration ?? 0.45,
          delay: 0.16,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
      <motion.div
        variants={{ hidden: { left: 0 }, visible: { left: "100%" } }}
        initial="hidden"
        animate={slideControls}
        transition={{ duration: duration ?? 0.42, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: 2,
          bottom: 2,
          left: 0,
          right: 0,
          zIndex: 20,
          background: boxColor ?? "var(--brand)",
          borderRadius: 4,
        }}
      />
    </div>
  );
});

// ==================== Ripple Component ====================

type RippleProps = {
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
  className?: string;
};

const Ripple = memo(function Ripple({
  mainCircleSize = 220,
  mainCircleOpacity = 0.22,
  numCircles = 8,
  className = "",
}: RippleProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden [mask-image:radial-gradient(circle_at_50%_50%,black_38%,transparent_80%)]",
        className,
      )}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 76;
        const opacity = Math.max(0.03, mainCircleOpacity - i * 0.025);
        const borderStyle = i === numCircles - 1 ? "dashed" : "solid";

        return (
          <span
            key={i}
            className="animate-ripple absolute rounded-full border border-border bg-brand/5"
            style={
              {
                "--i": i,
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                borderStyle,
                borderWidth: "1px",
                top: "50%",
                left: "50%",
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
});

// ==================== OrbitingCircles Component ====================

type OrbitingCirclesProps = {
  className?: string;
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  radius?: number;
  path?: boolean;
};

const OrbitingCircles = memo(function OrbitingCircles({
  className,
  children,
  reverse = false,
  duration = 20,
  delay = 10,
  radius = 50,
  path = true,
}: OrbitingCirclesProps) {
  return (
    <>
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          className="pointer-events-none absolute inset-0 size-full"
          aria-hidden="true"
        >
          <circle
            className="stroke-border stroke-1"
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}
      <div
        style={
          {
            "--duration": duration,
            "--radius": radius,
            "--delay": -delay,
          } as React.CSSProperties
        }
        className={cn(
          "animate-orbit absolute flex size-full transform-gpu items-center justify-center rounded-full border border-border bg-card [animation-delay:calc(var(--delay)*1000ms)]",
          { "[animation-direction:reverse]": reverse },
          className,
        )}
      >
        {children}
      </div>
    </>
  );
});

// ==================== TechOrbitDisplay Component ====================

type IconConfig = {
  className?: string;
  duration?: number;
  delay?: number;
  radius?: number;
  path?: boolean;
  reverse?: boolean;
  component: () => React.ReactNode;
};

type TechnologyOrbitDisplayProps = {
  iconsArray: IconConfig[];
  text?: string;
};

const TechOrbitDisplay = memo(function TechOrbitDisplay({
  iconsArray,
  text = "Prioris",
}: TechnologyOrbitDisplayProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-lg">
      <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-foreground to-muted-foreground/30 bg-clip-text text-center text-7xl font-semibold leading-none text-transparent">
        {text}
      </span>

      {iconsArray.map((icon, index) => (
        <OrbitingCircles
          key={index}
          className={icon.className}
          duration={icon.duration}
          delay={icon.delay}
          radius={icon.radius}
          path={icon.path}
          reverse={icon.reverse}
        >
          {icon.component()}
        </OrbitingCircles>
      ))}
    </div>
  );
});

// ==================== Google Icon (inline SVG, zero external dependency) ====================

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.805 10.023H12v3.955h5.617c-.242 1.296-.97 2.393-2.065 3.128v2.596h3.344c1.957-1.802 3.084-4.455 3.084-7.614 0-.707-.064-1.387-.175-2.065Z"
        opacity="0.9"
      />
      <path
        fill="currentColor"
        d="M12 22c2.79 0 5.13-.925 6.84-2.502l-3.344-2.596c-.926.62-2.11.988-3.496.988-2.69 0-4.967-1.816-5.78-4.258H2.764v2.677C4.465 19.69 7.96 22 12 22Z"
        opacity="0.72"
      />
      <path
        fill="currentColor"
        d="M6.22 13.632A6.01 6.01 0 0 1 5.904 12c0-.567.098-1.118.316-1.632V7.691H2.764A9.996 9.996 0 0 0 2 12c0 1.613.386 3.14 1.072 4.49l3.148-2.858Z"
        opacity="0.58"
      />
      <path
        fill="currentColor"
        d="M12 6.11c1.517 0 2.88.522 3.95 1.547l2.963-2.963C17.125 3.027 14.785 2 12 2 7.96 2 4.465 4.31 2.764 7.691l3.456 2.677C7.033 7.926 9.31 6.11 12 6.11Z"
        opacity="0.82"
      />
    </svg>
  );
}

// ==================== AnimatedForm Component ====================

type FieldType = "text" | "email" | "password";

export type AuthField = {
  label: string;
  name?: string;
  required?: boolean;
  type: FieldType;
  placeholder?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

type AnimatedFormProps = {
  header: string;
  subHeader?: string;
  fields: AuthField[];
  submitButton: string;
  textVariantButton?: string;
  errorField?: string;
  statusMessage?: string;
  fieldPerRow?: 1 | 2;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  googleLogin?: string;
  onGoogleLogin?: () => void;
  goTo?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

type Errors = Record<string, string>;

const AnimatedForm = memo(function AnimatedForm({
  header,
  subHeader,
  fields,
  submitButton,
  textVariantButton,
  errorField,
  statusMessage,
  fieldPerRow = 1,
  onSubmit,
  googleLogin,
  onGoogleLogin,
  goTo,
}: AnimatedFormProps) {
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const toggleVisibility = () => setVisible((prev) => !prev);

  const validateForm = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const currentErrors: Errors = {};
    fields.forEach((field) => {
      const key = field.name ?? field.label;
      const value = String(formData.get(key) ?? "").trim();

      if (field.required && !value) {
        currentErrors[field.label] = `${field.label} is required`;
      } else if (field.type === "email" && value && !/\S+@\S+\.\S+/.test(value)) {
        currentErrors[field.label] = "Invalid email address";
      } else if (field.type === "password" && value && value.length < 6) {
        currentErrors[field.label] =
          "Password must be at least 6 characters long";
      }
    });
    return currentErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formErrors = validateForm(event);
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      onSubmit(event);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <BoxReveal boxColor="var(--brand)" duration={0.35}>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {header}
        </h1>
      </BoxReveal>

      {subHeader && (
        <BoxReveal boxColor="var(--brand)" duration={0.35} className="pb-1">
          <p className="max-w-sm text-sm text-muted-foreground">{subHeader}</p>
        </BoxReveal>
      )}

      {googleLogin && (
        <>
          <BoxReveal
            boxColor="var(--muted)"
            duration={0.32}
            overflow="visible"
            width="100%"
          >
            <button
              className="group/btn relative h-10 w-full cursor-pointer rounded-md border border-border bg-card font-medium text-sm text-foreground transition-colors hover:border-brand-border hover:bg-brand-subtle"
              type="button"
              onClick={onGoogleLogin}
            >
              <span className="flex h-full w-full items-center justify-center gap-2.5">
                <GoogleMark />
                {googleLogin}
              </span>
              <BottomGradient />
            </button>
          </BoxReveal>

          <BoxReveal boxColor="var(--muted)" duration={0.3} width="100%">
            <div className="flex items-center gap-3 py-1">
              <hr className="flex-1 border-t border-dashed border-border" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                or
              </span>
              <hr className="flex-1 border-t border-dashed border-border" />
            </div>
          </BoxReveal>
        </>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div
          className={cn(
            "mb-2 grid grid-cols-1 gap-2",
            fieldPerRow === 2 && "md:grid-cols-2",
          )}
        >
          {fields.map((field) => {
            const inputName = field.name ?? field.label;
            return (
              <div key={field.label} className="flex flex-col gap-1.5">
                <BoxReveal boxColor="var(--muted)" duration={0.3}>
                  <Label htmlFor={inputName} className="text-foreground">
                    {field.label}{" "}
                    {field.required && (
                      <span className="text-destructive">*</span>
                    )}
                  </Label>
                </BoxReveal>

                <BoxReveal
                  width="100%"
                  boxColor="var(--muted)"
                  duration={0.3}
                  className="flex w-full flex-col"
                >
                  <div className="relative">
                    <Input
                      type={
                        field.type === "password"
                          ? visible
                            ? "text"
                            : "password"
                          : field.type
                      }
                      id={inputName}
                      name={inputName}
                      placeholder={field.placeholder}
                      onChange={field.onChange}
                      className={field.type === "password" ? "pr-10" : undefined}
                    />

                    {field.type === "password" && (
                      <button
                        type="button"
                        onClick={toggleVisibility}
                        aria-label={visible ? "Hide password" : "Show password"}
                        className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {visible ? (
                          <Eye className="size-4" aria-hidden="true" />
                        ) : (
                          <EyeOff className="size-4" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>

                  <div className="min-h-4 pt-1">
                    {errors[field.label] && (
                      <p className="font-mono text-[11px] text-destructive">
                        {errors[field.label]}
                      </p>
                    )}
                  </div>
                </BoxReveal>
              </div>
            );
          })}
        </div>

        {errorField && (
          <p className="mb-3 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 font-mono text-xs text-destructive">
            {errorField}
          </p>
        )}

        {statusMessage && (
          <p className="mb-3 rounded-md border border-brand-border bg-brand-subtle px-3 py-2 font-mono text-xs text-foreground">
            {statusMessage}
          </p>
        )}

        <BoxReveal
          width="100%"
          boxColor="var(--brand)"
          duration={0.32}
          overflow="visible"
        >
          <button
            className="group/btn relative block h-10 w-full cursor-pointer rounded-md bg-brand text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90 shadow-token"
            type="submit"
          >
            {submitButton} &rarr;
            <BottomGradient />
          </button>
        </BoxReveal>

        {textVariantButton && goTo && (
          <BoxReveal boxColor="var(--muted)" duration={0.3} width="100%">
            <div className="mt-4 text-center">
              <button
                type="button"
                className="cursor-pointer text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                onClick={goTo}
              >
                {textVariantButton}
              </button>
            </div>
          </BoxReveal>
        )}
      </form>
    </div>
  );
});

const BottomGradient = () => (
  <>
    <span className="pointer-events-none absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-brand to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
    <span className="pointer-events-none absolute inset-x-8 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-foreground/40 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
  </>
);

// ==================== AuthTabs Component ====================

interface AuthTabsProps {
  formFields: {
    header: string;
    subHeader?: string;
    fields: AuthField[];
    submitButton: string;
    textVariantButton?: string;
    errorField?: string;
    statusMessage?: string;
  };
  goTo: (event: React.MouseEvent<HTMLButtonElement>) => void;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onGoogleLogin?: () => void;
}

const AuthTabs = memo(function AuthTabs({
  formFields,
  goTo,
  handleSubmit,
  onGoogleLogin,
}: AuthTabsProps) {
  return (
    <div className="flex w-full justify-center">
      <AnimatedForm
        {...formFields}
        fieldPerRow={1}
        onSubmit={handleSubmit}
        goTo={goTo}
        googleLogin="Continue with Google"
        onGoogleLogin={onGoogleLogin}
      />
    </div>
  );
});

export {
  Input,
  BoxReveal,
  Ripple,
  OrbitingCircles,
  TechOrbitDisplay,
  AnimatedForm,
  AuthTabs,
  Label,
  BottomGradient,
};
