"use client";

import {
 useSectionObserver
}
from "@/hooks/useSectionObserver";

export default function AppInitializer() {
 useSectionObserver();
 return null;
}