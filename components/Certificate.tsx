"use client";

import { Document, Page, Text, View, StyleSheet, pdf } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 60,
    fontFamily: "Helvetica",
    backgroundColor: "#fffbf5",
  },
  border: {
    border: "3pt solid #e85d04",
    borderRadius: 8,
    padding: 40,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontFamily: "Helvetica-Bold",
    color: "#e85d04",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 30,
  },
  name: {
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
    marginBottom: 24,
  },
  body: {
    fontSize: 12,
    color: "#333",
    textAlign: "center",
    lineHeight: 1.6,
    marginBottom: 40,
  },
  date: {
    fontSize: 10,
    color: "#888",
  },
});

interface CertificateProps {
  studentName: string;
  completionDate: string;
}

function CertificateDocument({ studentName, completionDate }: CertificateProps) {
  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View style={styles.border}>
          <Text style={styles.title}>CERTIFICATE OF COMPLETION</Text>
          <Text style={styles.subtitle}>Online Japanese Learning Platform — Course 1</Text>
          <Text style={styles.name}>{studentName}</Text>
          <Text style={styles.body}>
            has successfully completed the OJLP-1 Beginner Japanese course,{"\n"}
            demonstrating proficiency in Hiragana, Katakana, basic Kanji,{"\n"}
            greetings, self-introduction, and everyday conversation.
          </Text>
          <Text style={styles.date}>Completed on {completionDate}</Text>
        </View>
      </Page>
    </Document>
  );
}

export async function generateCertificatePDF(studentName: string) {
  const now = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const blob = await pdf(
    <CertificateDocument studentName={studentName} completionDate={now} />
  ).toBlob();
  return blob;
}

export default function CertificateButton({ studentName }: { studentName: string }) {
  async function handleDownload() {
    const blob = await generateCertificatePDF(studentName);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "OJLP-1_Certificate.pdf";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      onClick={handleDownload}
      className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
    >
      Download Certificate (PDF)
    </button>
  );
}
