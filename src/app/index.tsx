import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    // View — กรอบทั้งหน้า
    <View style={styles.container}>
      {/* Image — รูปโปรไฟล์ */}
      <Image
        source={require('@/assets/images/LINE_20261202_151242.jpg')}
        style={styles.profileImage}
      />

      {/* Text — ชื่อ */}
      <Text style={styles.nameText}></Text>

      {/* Text — คำอธิบาย */}
      <Text style={styles.descText}></Text>

      {/* View — การ์ดข้อมูล */}
      <View style={styles.cardView}>จิราภรณ์ สินสายรัทย์
        <Text style={styles.cardText}>ห้อง BIT.1/5 เลขที่ 4</Text>
        <Text style={styles.cardText}>Email: @e-tech.ac.th</Text>
        <Text style={styles.cardText}>Phone: </Text>
      </View>

      {/* Text — หัวข้อ "ภาพกิจกรรม" */}
      <Text style={styles.sectionTitle}>ภาพกิจกรรม</Text>

      {/* View — แถวรูป */}
      <View style={styles.imageRow}>
        <Image
          source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAUad-cIaK7WuIw2McHx6EZe7l8MqnUV2lGnsALFbjGS61q6VuL3URkOo&s=10" }}
          style={styles.activityImage}
        />
        <Image
          source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCb62MnoWB_mqwx6MAvRF632I70UuAzDwnglF67MhOMxTT2qHklPgKUyw&s=10" }}
          style={styles.activityImage}
        />
        <Image
          source={{ uri: "https://static.thairath.co.th/media/Dtbezn3nNUxytg04aviDizx1si5FYFvDG9G45pBofrx1Xh.jpg" }}
          style={styles.activityImage}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // กรอบทั้งหน้า
  container: {
    flex: 1,
    backgroundColor: '#d3eeff',
    paddingTop: 64,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  // รูปโปรไฟล์
  profileImage: {
    width: 96,
    height: 96,
    borderWidth: 3,
    borderColor: '#5ab5ff',
    borderRadius: 48,
    marginBottom: 12,
  },
  // ชื่อ
  nameText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
    textAlign: 'center',
  },
  // คำอธิบาย
  descText: {
    fontSize: 13,
    color: '#737373',
    marginBottom: 20,
    textAlign: 'center',
  },
  // การ์ดข้อมูล
  cardView: {
    backgroundColor: '#3d7eb2',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    width: '100%',
    gap: 6,
    marginBottom: 24,
  },
  // ข้อความภายในการ์ด (ห้อง / อีเมล / เบอร์)
  cardText: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
  // หัวข้อ "ภาพกิจกรรม"
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1a1a1a',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  // แถวรูป
  imageRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    gap: 10,
  },
  // รูปกิจกรรม
  activityImage: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 10,
  },
});
