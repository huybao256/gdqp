const fs = require('fs');
const path = 'c:/Users/Huy Bao/gdqpcinhthuc/index.html';

let content = fs.readFileSync(path, 'utf8');
let lines = content.split('\n');

// Find the second 'const contentData = {' 
let count = 0;
let startIdx = -1;
let endIdx = -1;

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('const contentData = {')) {
    count++;
    if (count === 2) {
      startIdx = i;
    }
  }
  if (startIdx > -1 && i > startIdx && lines[i].trim() === '};') {
    endIdx = i;
    break;
  }
}

console.log(`Found second contentData from line ${startIdx+1} to ${endIdx+1} (${endIdx - startIdx + 1} lines)`);

if (startIdx === -1 || endIdx === -1) {
  console.error('Could not find second contentData block');
  process.exit(1);
}

// New content for the second contentData block
const newBlock = `  // Second script block contentData (matches first block structure)
  const contentData = {
  reconnaissance: {
    title: "Trinh sát & Hệ thống báo động",
    description: "Nhân lực tại các vọng quan sát trên cao phát hiện phương tiện bay.",
    fullTextPeace: \`<ul>
      <li><strong>Trinh sát, quan sát, thông báo và báo động</strong> là công việc vô cùng quan trọng trong phòng không nhân dân.</li>
      <li>Nhân lực được tổ chức tại các <strong>vọng quan sát trên các địa điểm cao</strong> để <strong>phát hiện sớm phương tiện bay</strong>.</li>
      <li>Quy trình: <strong>Phát hiện mục tiêu → Báo cáo sở chỉ huy → Kích hoạt hệ thống âm thanh</strong> (còi, loa, kẻng).</li>
      <li>Vai trò: <strong>Tạo thời gian dự trữ</strong> để nhân dân di chuyển vào công trình trú ẩn.</li>
    </ul>\`,
    fullTextWar: \`<ul>
      <li>⚠️ <strong>CHUYỂN ĐỘ ƯU TIÊN – TRINH SÁT CẤP TIẾN:</strong> Lực lượng trinh sát <strong>liên tục quét xung quanh</strong>.</li>
      <li><strong>Phát hiện mục tiêu ngay lập tức</strong> báo cáo – không được chậm trễ.</li>
      <li>Báo động ở <strong>cấp độ cao nhất</strong>: còi dài, loa thông báo khẩn cấp.</li>
      <li>Toàn dân <strong>nhanh chóng di chuyển</strong> vào công trình trú ẩn gần nhất.</li>
    </ul>\`
  },
  evacuation: {
    title: "Sơ tán & Phân tán",
    description: "Sơ tán dài hạn, sơ tán khẩn cấp, sơ tán tại chỗ.",
    fullTextPeace: \`<ul>
      <li><strong>Tổ chức sơ tán, phân tán phòng tránh</strong> là biện pháp bảo vệ nhân dân.</li>
      <li><strong>Sơ tán dài hạn:</strong> Di chuyển trẻ em, người già ra khỏi khu vực trọng điểm.</li>
      <li><strong>Sơ tán khẩn cấp:</strong> Di chuyển ngay khi có thông tin tập kích.</li>
      <li><strong>Sơ tán tại chỗ:</strong> Phân tán mật độ để giảm thiệt hại.</li>
    </ul>\`,
    fullTextWar: \`<ul>
      <li>🚨 <strong>HÀNH ĐỘNG KHẨN CẤP:</strong> Di chuyển ngay đến hầm trú ẩn.</li>
      <li>Người già, trẻ em được <strong>ưu tiên sơ tán trước</strong>.</li>
      <li><strong>Phân tán mật độ</strong> – tránh tập trung đông.</li>
      <li>Thời gian tối đa: <strong>3–5 phút</strong>.</li>
    </ul>\`
  },
  combat: {
    title: "Hoạt động Đánh địch",
    description: "Phối hợp lực lượng chống mục tiêu bay thấp, UAV.",
    fullTextPeace: \`<ul>
      <li><strong>Tổ chức đánh địch tiến công đường không</strong> là hoạt động quân sự quan trọng.</li>
      <li>Phối hợp <strong>Bộ đội địa phương, Dân quân tự vệ, Bộ đội Biên phòng</strong>.</li>
      <li>Vũ khí: <strong>súng máy phòng không</strong> và súng bộ binh.</li>
      <li>Nhiệm vụ: đánh <strong>mục tiêu bay thấp, trực thăng, UAV</strong>; vây bắt phi công.</li>
    </ul>\`,
    fullTextWar: \`<ul>
      <li>⚔️ <strong>MỞ CUỘC PHÁO KÍCH:</strong> Triển khai <strong>súng máy phòng không</strong>.</li>
      <li><strong>Dân quân tự vệ sẵn sàng</strong> – bám trụ vị trí.</li>
      <li>Mục tiêu: <strong>Bắn hạ máy bay</strong>, tiêu diệt UAV, <strong>vây bắt phi công</strong>.</li>
      <li>Yêu cầu: Bắn chính xác, <strong>không để mục tiêu thoát</strong>.</li>
    </ul>\`
  },
  recovery: {
    title: "Khắc phục & Ổn định",
    description: "Cứu sập, cứu thương, PCCC, sửa chữa hạ tầng.",
    fullTextPeace: \`<ul>
      <li><strong>Khắc phục hậu quả</strong> là hoạt động sau mỗi lần tập kích.</li>
      <li><strong>Cứu sập:</strong> Tháo dỡ đổ nát nhằm <strong>cứu người bị kẹt</strong>.</li>
      <li><strong>Cứu thương:</strong> Sơ cứu tại chỗ → Tuyến cấp cứu → Bệnh viện tuyến trên.</li>
      <li><strong>PCCC:</strong> Dập tắt cháy tại kho tàng, khu dân cư.</li>
      <li><strong>Hậu cần:</strong> Sửa chữa hạ tầng, cung cấp thực phẩm.</li>
    </ul>\`,
    fullTextWar: \`<ul>
      <li>🚑 <strong>KHẨN CẤP:</strong> Đội cứu sập triển khai – <strong>giải cứu người bị kẹt</strong>.</li>
      <li><strong>Y tá cấp cứu</strong> di chuyển người bị thương đến điểm y tế.</li>
      <li>PCCC <strong>dập tắt cháy</strong> – ngăn cháy lan.</li>
      <li>Hậu cần: <strong>lương thực, nước uống</strong> cho nhân dân.</li>
    </ul>\`
  },
  "citizen-responsibility": {
    title: "Trách nhiệm của Công dân",
    description: "Chấp hành pháp luật, tham gia PKND, tuyên truyền, hỗ trợ gia đình chính sách.",
    fullTextPeace: \`<ul>
      <li><strong>Chấp hành nghiêm các quy định pháp luật</strong> về PKND. Thể hiện <strong>tính kỷ luật</strong>, nền tảng cho hoạt động <strong>thống nhất và hiệu quả</strong>.</li>
      <li><strong>Tham gia các tổ, đội chuyên môn</strong> PKND. Thực hiện nhiệm vụ trong <strong>thời bình và thời chiến</strong>.</li>
      <li><strong>Tham gia tuyên truyền, giáo dục;</strong> huấn luyện kiến thức phòng không. Giúp người dân <strong>luôn chủ động, bình tĩnh</strong>.</li>
      <li><strong>Thăm hỏi, giúp đỡ</strong> gia đình chính sách – thể hiện <strong>tinh thần đoàn kết</strong>.</li>
    </ul>\`,
    fullTextWar: \`<ul>
      <li>🔴 <strong>NGHIÊM CHỈNH CHẤP HÀNH</strong> mọi mệnh lệnh của chính quyền.</li>
      <li><strong>Tham gia ngay các tổ, đội phòng không</strong> – thực hiện đúng nhiệm vụ.</li>
      <li><strong>Phối hợp chặt chẽ</strong> – tuân thủ kỷ luật chiến trường.</li>
      <li><strong>Động viên, hỗ trợ lẫn nhau</strong> – hậu phương vững chắc.</li>
    </ul>\`
  },
  "student-responsibility": {
    title: "Trách nhiệm của Học sinh",
    description: "Học tập GDQP, xây dựng công trình, chấp hành quy định, khắc phục hậu quả.",
    fullTextPeace: \`<ul>
      <li><strong>Tham gia học tập đầy đủ</strong>, đặc biệt môn <strong>GDQP-AN</strong>. Trang bị kiến thức quốc phòng, biện pháp phòng tránh.</li>
      <li><strong>Xây dựng công trình phòng không</strong> (hầm, hào trú ẩn); chuẩn bị <strong>nơi an toàn</strong> cho GV và HS.</li>
      <li>Khi có tình huống: <strong>mặc trang phục sẫm màu, đội mũ rơm</strong>; <strong>sơ tán</strong> đúng quy định; vào hầm trú ẩn khi có báo động.</li>
      <li><strong>Giữ bình tĩnh</strong>, không hoảng loạn, làm theo hướng dẫn của thầy cô.</li>
      <li>Sau nguy hiểm: <strong>khắc phục hậu quả</strong> – dọn dẹp, sửa chữa, hỗ trợ cứu nạn.</li>
    </ul>\`,
    fullTextWar: \`<ul>
      <li>🎒 <strong>NGAY LẬP TỨC mặc trang phục sẫm màu, đội mũ rơm</strong>.</li>
      <li><strong>Nhanh chóng vào hầm trú ẩn</strong> – không chạy lung tung.</li>
      <li><strong>GIỮ BÌNH TĨNH, KHÔNG HOẢNG LOẠN</strong> – làm theo hướng dẫn thầy cô.</li>
      <li>Chủ động <strong>phòng tránh bom, đạn, tên lửa</strong>.</li>
      <li>Sau tập kích: <strong>cứu nạn, cứu hộ, dọn dẹp</strong>.</li>
    </ul>\`
  },
  "historical-context": {
    title: "Bối cảnh Lịch sử: Chiến dịch Hà Nội 1972",
    description: "12 ngày đêm B-52 ném bom, toàn dân bảo vệ Thủ đô – Điện Biên Phủ trên không.",
    fullTextPeace: \`<ul>
      <li>Trong <strong>12 ngày đêm cuối năm 1972</strong>, máy bay <strong>B-52</strong> ném bom dữ dội xuống Hà Nội.</li>
      <li>Không chỉ bộ đội, mà <strong>toàn thể nhân dân tham gia bảo vệ thành phố</strong>.</li>
      <li>Người dân <strong>đào hầm trú ẩn</strong>; học sinh <strong>đội mũ rơm, mặc quần áo sẫm màu</strong>.</li>
      <li>Khi có <strong>còi báo động</strong>, nhanh chóng xuống hầm trú ẩn.</li>
      <li>Sau mỗi trận bom: <strong>cứu sập, cứu thương, dọn dẹp</strong> để thành phố tiếp tục hoạt động.</li>
      <li>Chính nhờ <strong>thế trận PKND rộng khắp</strong> – Hà Nội đứng vững, <strong>"Điện Biên Phủ trên không"</strong>.</li>
    </ul>\`,
    fullTextWar: \`<ul>
      <li>🔥 <strong>HÀ NỘI, THÁNG 12/1972:</strong> <strong>Hàng trăm lượt B-52</strong> ném bom rải thảm.</li>
      <li><strong>Toàn dân đứng lên chiến đấu</strong> – không ai đứng ngoài cuộc.</li>
      <li>Đào hầm khắp nơi, <strong>chấp hành báo động ngay lập tức</strong>.</li>
      <li>Sau mỗi trận bom: <strong>cứu sập, cứu thương, dập tắt cháy</strong>.</li>
      <li><strong>"Điện Biên Phủ trên không"</strong> – sức mạnh <strong>toàn dân đánh giặc</strong>.</li>
    </ul>\`
  },
  "lessons-learned": {
    title: "Bài học Rút ra",
    description: "Phòng không là nhiệm vụ toàn dân, cần đoàn kết và luôn sẵn sàng.",
    fullTextPeace: \`<ul>
      <li><strong>Phòng không nhân dân là nhiệm vụ của toàn dân</strong> – mọi người đều phải tham gia.</li>
      <li>Thể hiện <strong>đoàn kết, kỷ luật và lòng yêu nước</strong>.</li>
      <li><strong>Công dân cần chủ động</strong> học tập, chấp hành và tham gia tích cực.</li>
      <li><strong>Học sinh cần rèn luyện</strong>, nâng cao ý thức, sẵn sàng góp sức.</li>
      <li>Dù hòa bình, <strong>sự chuẩn bị và trách nhiệm luôn cần thiết</strong>. Bảo vệ bầu trời là <strong>trách nhiệm chung</strong>.</li>
    </ul>\`,
    fullTextWar: \`<ul>
      <li>⚡ <strong>ĐÂY LÀ LÚC HÀNH ĐỘNG:</strong> Kiến thức phải <strong>áp dụng ngay</strong>.</li>
      <li><strong>Toàn dân thống nhất</strong> – không ai đứng ngoài cuộc.</li>
      <li><strong>Kỷ luật là sức mạnh:</strong> Hành động nhanh, chính xác.</li>
      <li><strong>Tinh thần không khuất phục:</strong> Toàn dân đoàn kết, không kẻ thù nào khuất phục được.</li>
      <li><strong>Bảo vệ bầu trời Tổ quốc</strong> – nhiệm vụ thiêng liêng!</li>
    </ul>\`
  }
  };`;

// Replace lines
const newLines = [...lines.slice(0, startIdx), ...newBlock.split('\n'), ...lines.slice(endIdx + 1)];
fs.writeFileSync(path, newLines.join('\n'), 'utf8');
console.log('Successfully replaced second contentData block');
