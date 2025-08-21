import React from "react";

const GradientButton = React.forwardRef(
  ({ children, style, variant = "default", ...props }, ref) => {
    // define gradient styles
    const styles = {
      default: {
        background: "linear-gradient(90deg, #c96287 0%, #cc7d23 100%)",
      },
      variant: {
        background:
          "linear-gradient(200deg, #1f3f6d 0%, #469396 50%, #f1ffa5 100%)",
      },
    };

    return (
      <button
        ref={ref}
        style={{
          color: "#fff",
          border: "none",
          borderRadius: "11px",
          minWidth: "132px",
          padding: "16px 36px",
          fontWeight: "bold",
          fontSize: "16px",
          cursor: "pointer",
          ...(styles[variant] || styles.default),
          ...style,
        }}
        {...props}
      >
        {children}
      </button>
    );
  }
);

GradientButton.displayName = "GradientButton";

export default GradientButton;
