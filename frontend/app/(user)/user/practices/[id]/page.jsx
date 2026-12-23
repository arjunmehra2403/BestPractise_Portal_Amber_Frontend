"use client";

import { useParams } from "next/navigation";
import PracticeDetailView from "@/components/practice/PracticeDetailView";

export default function UserPracticeDetailPage() {
  const { id } = useParams();
  return <PracticeDetailView id={id} role="user" />;
}