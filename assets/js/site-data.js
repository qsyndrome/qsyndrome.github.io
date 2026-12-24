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
    {
      slug: "distributed-computing",
      title: "Distributed Computing",
      description: "Notes on distributed systems, consensus, fault tolerance, and concurrent algorithms.",
    },
  ],
  // Ordered newest -> oldest
  posts: [
    {
      slug: "leader-election-in-cdns-akamai",
      title: "Leader Election in Production CDNs: How Akamai Coordinates the Edge",
      date: "2026-12-24",
      summary: "How global CDNs like Akamai use quorum-based leader election across edge clusters, mapping engines, and configuration pipelines—and how production fault models contrast with sublinear theory.",
      series: "distributed-computing",
    },
    {
      slug: "classical-leader-election-model",
      title: "Classical Leader Election Model Leading to O(√(n log³ n)) Message Complexity",
      date: "2026-12-24",
      summary: "Why sublinear O(√(n log³ n)) leader election is possible: dissecting the synchronous CONGEST, complete-graph, implicit-termination, and randomized model assumptions.",
      series: "distributed-computing",
    },
    {
      slug: "classical-leader-election",
      title: "Classical Leader Election in O(√(n log³ n)) Messages",
      date: "2026-12-24",
      summary: "How the randomized Candidate–Referee protocol breaks the linear message barrier in complete networks, electing a unique leader in 2 rounds using O(√(n log³ n)) messages.",
      series: "distributed-computing",
    },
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
