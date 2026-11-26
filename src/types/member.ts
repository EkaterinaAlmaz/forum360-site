export type MemberId = "ekaterina" | "marina" | "lyubov" | "anastasia" | "darya";

export type Member = {
  name: string;
  role: string;
  photo: string;
  desc: string;
  s1: string;
  s2: string;
  s2Lab: string;
  s3: string;
  s3Lab: string;
  extraStat?: { value: string; label: string };
  experience: string;
};
