export function BrandMark({ size = 32, className = "" }) {
    return <span aria-label="Point of Sales" className={className} style={{ fontSize: size * 0.46, fontWeight: 700 }}>POS</span>;
}

export function BrandLogo({ height = 44, className = "" }) {
    return <span className={className} style={{ fontSize: height * 0.5, fontWeight: 700, whiteSpace: "nowrap" }}>Point of Sales</span>;
}
