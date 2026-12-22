window.SITE_DATA = {
  brand: "qsyndrome",
  footerCopy: "\u00A9 2026 qsyndrome",
  nav: [
    { href: "/", label: "Home" },
    { href: "/series/", label: "Series" },
    { href: "/about/", label: "About" },
  ],
  series: [
    {
      slug: "quantum-computation-basics",
      title: "Quantum Computation Basics",
      description: "Foundational notes on qubits, entanglement, quantum gates, and elementary quantum protocols.",
    },
    {
      slug: "stabilizer-notes",
      title: "Stabilizer Formalism Notes",
      description: "Compact notes on Pauli groups, syndromes, and quantum error-correcting codes.",
    },
  ],
  // Ordered newest -> oldest
  posts: [
    {
      slug: "quantum-teleportation",
      title: "Quantum Teleportation Using a Maximally Entangled State",
      date: "2026-12-22",
      summary: "How Alice transfers an unknown qubit state to Bob using a shared Bell pair, a Bell-basis measurement, and two classical bits.",
      series: "quantum-computation-basics",
    },
    {
      slug: "superdense-coding",
      title: "Superdense Coding: Sending Two Match Results in One Qubit",
      date: "2026-12-22",
      summary: "How a pre-shared Bell pair lets Alice encode the outcomes of two India vs. Sri Lanka matches into a single qubit sent to Bob.",
      series: "quantum-computation-basics",
    },
    {
      slug: "stabilizer-syndromes",
      title: "Measuring Pauli Syndromes Without Collapsing the Codeword",
      date: "2026-12-20",
      summary: "Why commuting Pauli checks reveal single-qubit bit flips while leaving arbitrary logical superpositions untouched.",
      series: "stabilizer-notes",
    },
    {
      slug: "reversible-computation-toffoli",
      title: "Uncomputing Ancillas in Reversible Circuits",
      date: "2026-12-18",
      summary: "How Toffoli-based reversible circuits simulate classical logic cleanly and why uncomputation is mandatory before interference.",
      series: null,
    },
  ],
};
