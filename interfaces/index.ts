export interface CardProps {
  title: string;
  location?: string;
  price?: string;
  imageUrl?: string;
}

export interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  disabled?: boolean;
}
