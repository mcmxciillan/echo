'use client';

import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontFamily: 'Helvetica',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 30,
    textAlign: 'center',
    color: '#666',
  },
  section: {
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 5,
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#000',
    paddingVertical: 5,
    marginBottom: 5,
  },
  cellDate: { width: '20%', fontSize: 10 },
  cellType: { width: '20%', fontSize: 10 },
  cellHours: { width: '15%', fontSize: 10 },
  cellNotes: { width: '45%', fontSize: 10 },
  totalSection: {
    marginTop: 30,
    paddingTop: 10,
    borderTopWidth: 2,
    borderTopColor: '#000',
  },
  totalText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});

interface CertificatePDFProps {
  logs: any[];
  name: string;
}

export const CertificatePDF = ({ logs, name }: CertificatePDFProps) => {
  const directHours = logs.filter(l => l.type === 'Direct').reduce((acc, c) => acc + c.hours, 0);
  const indirectHours = logs.filter(l => l.type === 'Indirect').reduce((acc, c) => acc + c.hours, 0);
  const totalHours = directHours + indirectHours;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Supervision Log Report</Text>
        <Text style={styles.subtitle}>Supervisee: {name}</Text>
        <Text style={{ fontSize: 10, marginBottom: 20, textAlign: 'center' }}>
            Generated via Echo - The Professional Network for Clinicians
        </Text>

        <View style={styles.totalSection}>
            <Text style={styles.totalText}>Total Hours: {totalHours}</Text>
            <Text>Direct: {directHours} | Indirect: {indirectHours}</Text>
        </View>

        <View style={{ marginTop: 20 }}>
            <View style={styles.headerRow}>
                <Text style={styles.cellDate}>Date</Text>
                <Text style={styles.cellType}>Type</Text>
                <Text style={styles.cellHours}>Hours</Text>
                <Text style={styles.cellNotes}>Notes</Text>
            </View>
            
            {logs.map((log, i) => (
                <View key={i} style={styles.row}>
                     <Text style={styles.cellDate}>{new Date(log.date).toLocaleDateString()}</Text>
                     <Text style={styles.cellType}>{log.type}</Text>
                     <Text style={styles.cellHours}>{log.hours}</Text>
                     <Text style={styles.cellNotes}>{log.notes || '-'}</Text>
                </View>
            ))}
        </View>
      </Page>
    </Document>
  );
};
