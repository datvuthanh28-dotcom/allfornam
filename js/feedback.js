'use strict';
// Mã câu → nội dung phương án sai → lời hướng dẫn. Câu đúng/sai chỉ có một lỗi, dùng q.why.
const reasons = {
  "01-001": {
    "Tên An": "Tên An cho biết điểm thuộc về ai.",
    "Môn Tin": "Tên môn cho biết con số là điểm môn nào.",
    "Số 8": "Số 8 là dữ liệu được in lên vật mang tin."
  },
  "01-002": {
    "Kích thước giấy": "Khổ giấy chỉ cho em biết tờ giấy lớn hay nhỏ.",
    "Màu ô và độ rộng cột": "Ô rộng hay có màu vẫn có thể chứa điểm của bất kì môn nào.",
    "Ngày mua máy": "Ngày mua máy không cho em biết ai được 8 điểm."
  },
  "01-003": {
    "Truyền": "Truyền là gửi dữ liệu đã có đến nơi khác.",
    "Lưu trữ": "Lưu trữ là giữ số đo để dùng lại.",
    "So sánh": "Muốn so sánh, trước hết cần có các số đo."
  },
  "01-004": {
    "Truyền tin": "Truyền tin chỉ chuyển số đo đến nơi khác.",
    "Thu nhận": "Thu nhận chỉ cung cấp số đo ban đầu.",
    "Lưu bản sao": "Sao lưu tạo thêm bản giống hệt, chưa chọn được số lớn nhất."
  },
  "01-009": {
    "1": "Em chọn 1, thấp hơn kết quả cần tìm 1 đơn vị.",
    "8": "Em chọn 8, cao hơn kết quả cần tìm 6 đơn vị.",
    "10": "Em chọn 10, cao hơn kết quả cần tìm 8 đơn vị."
  },
  "01-010": {
    "1 KiB": "Một KiB gồm 1 024 byte.",
    "1 b": "Chữ b thường chỉ một bit.",
    "1 MiB": "Một MiB gồm 1 024 KiB."
  },
  "01-011": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 2 đơn vị.",
    "3": "Em chọn 3, thấp hơn kết quả cần tìm 1 đơn vị.",
    "8": "Em chọn 8, cao hơn kết quả cần tìm 4 đơn vị."
  },
  "01-012": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 1 đơn vị.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 1 đơn vị.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "02-001": {
    "SSD": "SSD lưu tệp lâu dài.",
    "RAM": "RAM giữ dữ liệu tạm thời khi máy hoạt động.",
    "Màn hình": "Màn hình hiển thị kết quả."
  },
  "02-002": {
    "RAM": "RAM giữ dữ liệu tạm thời khi máy hoạt động.",
    "Micro": "Micro thu âm thanh.",
    "Chuột": "Chuột giúp đưa thao tác trỏ và chọn vào máy."
  },
  "02-003": {
    "Máy in": "Máy in đưa dữ liệu từ máy ra giấy.",
    "Máy chiếu": "Máy chiếu đưa hình ảnh lên màn chiếu.",
    "Loa": "Loa phát âm thanh."
  },
  "02-004": {
    "Thiết bị ra": "Màn hình là thiết bị ra khi hiện hình. Ở đây em đang chạm để gửi vị trí vào máy.",
    "Bộ xử lí": "Bộ xử lí nhận dữ liệu từ màn hình rồi mới tính toán.",
    "Thiết bị lưu trữ": "Màn hình nhận tọa độ chạm chứ không giữ tệp lâu dài."
  },
  "02-007": {
    "Trình soạn thảo": "Trình soạn thảo dùng bộ nhớ để mở văn bản, không quản lí bộ nhớ cho cả máy.",
    "Trình duyệt": "Trình duyệt mở và hiển thị trang web.",
    "Bảng tính": "Bảng tính dùng bộ nhớ để tính các ô, không phân phối bộ nhớ cho ứng dụng khác."
  },
  "02-008": {
    "Chrome và iOS": "iOS đúng loại nhưng Chrome là trình duyệt.",
    "Word và Windows": "Windows đúng loại nhưng Word là ứng dụng soạn thảo.",
    "Excel và macOS": "macOS đúng loại nhưng Excel là ứng dụng bảng tính."
  },
  "02-011": {
    "Nhà sản xuất SSD": "SSD xuất hiện rất lâu sau bản thiết kế Máy phân tích.",
    "Người quản trị mạng": "Người quản trị mạng vận hành mạng, đây là câu hỏi về người thiết kế máy tính cơ khí.",
    "Ada Lovelace": "Ada Lovelace viết thuật toán cho chiếc máy này. Em đang cần tìm người thiết kế máy."
  },
  "02-012": {
    "Mạch tích hợp → đèn điện tử → bóng bán dẫn": "Mạch tích hợp xuất hiện sau bóng bán dẫn, em đặt nó quá sớm.",
    "Bóng bán dẫn → đèn điện tử → mạch tích hợp": "Đèn điện tử có trước bóng bán dẫn. Em đảo hai mốc đầu.",
    "Bộ vi xử lí → đèn điện tử → bóng bán dẫn": "Bộ vi xử lí ra đời sau mạch tích hợp nên không thể đứng đầu."
  },
  "02-013": {
    "Trình duyệt": "Trình duyệt mở và hiển thị trang web.",
    "Thiết bị lưu trữ rời": "Ổ rời giữ tệp, không điều khiển chu trình của thiết bị.",
    "Phần mềm soạn thảo": "Chương trình soạn thảo giúp em viết văn bản, không tự điều khiển máy."
  },
  "02-014": {
    "Thiết bị quang học thuần túy": "Bánh răng là chi tiết cơ khí, không phải bộ phận hoạt động thuần bằng ánh sáng.",
    "Thuần cơ học": "Em đã tính phần bánh răng nhưng bỏ qua phần chạy bằng điện.",
    "Máy tính bảng": "Máy tính bảng là thiết bị điện tử hiện đại, không phải kiểu máy dùng cơ cấu bánh răng trong đề."
  },
  "02-017": {
    "D:": "D: là ổ đĩa, còn hai cấp thư mục phía sau.",
    "Tin": "Trong Tin còn có thư mục Bai. Em cần lấy cấp gần tệp nhất.",
    "Nam.docx": "Nam.docx là chính tệp cần tìm, em hãy nhìn sang bên trái dấu gạch chéo cuối."
  },
  "02-018": {
    "Xóa": "Xóa làm mất bản ở vị trí cũ mà chưa tạo được bản ở nơi mới.",
    "Đổi tên": "Đổi tên chỉ thay tên tệp.",
    "Di chuyển": "Di chuyển làm thay đổi nơi lưu bản gốc."
  },
  "02-019": {
    "Sao chép tệp sang USB": "USB chỉ thay đổi nơi lưu. Tệp Word trên USB vẫn là tệp Word.",
    "Chỉ đổi đuôi thành .pdf": "Đổi đuôi chỉ đổi nhãn của tệp. Cấu trúc bên trong vẫn là tài liệu gốc.",
    "Đổi tên thư mục": "Tên thư mục nằm ngoài tệp nên đổi nó không chuyển được định dạng tài liệu."
  },
  "02-020": {
    "Thu_chi.mp4": "MP4 lưu video, em không thể sửa công thức ở từng ô trong video.",
    "Thu_chi.png": "PNG chỉ giữ hình ảnh của bảng, bấm vào con số cũng không sửa được công thức.",
    "Thu_chi.pptx": "PPTX là bài trình chiếu. Em cần bảng tính gốc để sửa các ô."
  },
  "02-029": {
    "Micro và máy quét": "Micro nhận tiếng, máy quét nhận hình. Cả hai đều đưa dữ liệu vào.",
    "Bàn phím và loa": "Loa đưa tiếng ra nhưng bàn phím lại đưa kí tự vào.",
    "Chuột và màn hình": "Màn hình hiển thị kết quả nhưng chuột đưa thao tác vào."
  },
  "02-030": {
    "lop": "lop vẫn nằm bên trái dấu chấm, thuộc phần tên.",
    "Anh": "Anh là phần đầu tên tệp, chưa phải phần chỉ định dạng.",
    "Dấu gạch dưới": "Gạch dưới nối hai từ trong tên. Em cần nhìn sau dấu chấm cuối."
  },
  "03-001": {
    "Wi-Fi": "Wi-Fi là công nghệ kết nối mạng không dây.",
    "Web": "Web là dịch vụ cho phép truy cập các trang siêu văn bản.",
    "Internet": "Internet là mạng toàn cầu kết nối nhiều mạng nhỏ."
  },
  "03-002": {
    "Web": "Web là dịch vụ cho phép truy cập các trang siêu văn bản.",
    "Wi-Fi": "Wi-Fi là công nghệ kết nối mạng không dây.",
    "Mạng LAN": "LAN kết nối thiết bị trong phạm vi nhỏ như một phòng học."
  },
  "03-003": {
    "Mạng LAN": "LAN kết nối thiết bị trong phạm vi nhỏ như một phòng học.",
    "Internet": "Internet là mạng toàn cầu kết nối nhiều mạng nhỏ.",
    "Web": "Web là dịch vụ cho phép truy cập các trang siêu văn bản."
  },
  "03-004": {
    "Wi-Fi": "Wi-Fi là công nghệ kết nối mạng không dây.",
    "Mạng LAN": "LAN kết nối thiết bị trong phạm vi nhỏ như một phòng học.",
    "Internet": "Internet là mạng toàn cầu kết nối nhiều mạng nhỏ."
  },
  "03-009": {
    "Router": "Router chuyển dữ liệu giữa các mạng.",
    "Máy in mạng": "Máy in mạng nhận và in tài liệu qua mạng.",
    "Điểm truy cập Wi-Fi": "Điểm truy cập giúp thiết bị không dây kết nối vào mạng."
  },
  "03-010": {
    "Máy in mạng": "Máy in mạng nhận và in tài liệu qua mạng.",
    "Điểm truy cập Wi-Fi": "Điểm truy cập giúp thiết bị không dây kết nối vào mạng.",
    "Switch": "Switch thường nối các thiết bị trong cùng mạng cục bộ."
  },
  "03-011": {
    "Router": "Router chuyển dữ liệu giữa các mạng.",
    "Switch": "Switch thường nối các thiết bị trong cùng mạng cục bộ.",
    "Máy in mạng": "Máy in mạng nhận và in tài liệu qua mạng."
  },
  "03-012": {
    "Switch": "Switch thường nối các thiết bị trong cùng mạng cục bộ.",
    "Điểm truy cập Wi-Fi": "Điểm truy cập giúp thiết bị không dây kết nối vào mạng.",
    "Router": "Router chuyển dữ liệu giữa các mạng."
  },
  "03-017": {
    "Trang web": "Trang web là một trang nội dung riêng lẻ.",
    "URL": "URL là địa chỉ của tài nguyên.",
    "Siêu liên kết": "Siêu liên kết là thành phần có thể bấm để đi tới đích."
  },
  "03-018": {
    "Siêu liên kết": "Siêu liên kết là thành phần có thể bấm để đi tới đích.",
    "Website": "Website là tập hợp các trang liên quan.",
    "URL": "URL là địa chỉ của tài nguyên."
  },
  "03-019": {
    "Siêu liên kết": "Siêu liên kết là thành phần có thể bấm để đi tới đích.",
    "Trang web": "Trang web là một trang nội dung riêng lẻ.",
    "Website": "Website là tập hợp các trang liên quan."
  },
  "03-020": {
    "URL": "URL là địa chỉ của tài nguyên.",
    "Trang web": "Trang web là một trang nội dung riêng lẻ.",
    "Website": "Website là tập hợp các trang liên quan."
  },
  "03-025": {
    "Thư điện tử": "Thư điện tử dùng để gửi và nhận thư.",
    "Máy tìm kiếm": "Máy tìm kiếm nhận từ khóa rồi trả về kết quả liên quan.",
    "Hệ điều hành": "Hệ điều hành quản lí phần cứng và cung cấp môi trường chạy ứng dụng."
  },
  "03-026": {
    "Hệ điều hành": "Hệ điều hành quản lí phần cứng và cung cấp môi trường chạy ứng dụng.",
    "Thư điện tử": "Thư điện tử dùng để gửi và nhận thư.",
    "Trình duyệt": "Trình duyệt mở và hiển thị trang web."
  },
  "03-027": {
    "Máy tìm kiếm": "Máy tìm kiếm nhận từ khóa rồi trả về kết quả liên quan.",
    "Hệ điều hành": "Hệ điều hành quản lí phần cứng và cung cấp môi trường chạy ứng dụng.",
    "Trình duyệt": "Trình duyệt mở và hiển thị trang web."
  },
  "03-028": {
    "Máy tìm kiếm": "Máy tìm kiếm nhận từ khóa rồi trả về kết quả liên quan.",
    "Thư điện tử": "Thư điện tử dùng để gửi và nhận thư.",
    "Trình duyệt": "Trình duyệt mở và hiển thị trang web."
  },
  "04-001": {
    "Tính chính xác": "Tính chính xác xét dữ kiện có đúng thực tế hay không.",
    "Tính sử dụng được": "Tính sử dụng được xét người nhận có thể khai thác thông tin cho mục đích của mình hay không.",
    "Tính đầy đủ": "Tính đầy đủ xét có thiếu dữ kiện cần thiết hay không."
  },
  "04-002": {
    "Tính sử dụng được": "Tính sử dụng được xét người nhận có thể khai thác thông tin cho mục đích của mình hay không.",
    "Tính đầy đủ": "Tính đầy đủ xét có thiếu dữ kiện cần thiết hay không.",
    "Tính mới": "Tính mới xét thông tin còn cập nhật hay đã cũ."
  },
  "04-003": {
    "Tính chính xác": "Tính chính xác xét dữ kiện có đúng thực tế hay không.",
    "Tính sử dụng được": "Tính sử dụng được xét người nhận có thể khai thác thông tin cho mục đích của mình hay không.",
    "Tính mới": "Tính mới xét thông tin còn cập nhật hay đã cũ."
  },
  "04-004": {
    "Tính mới": "Tính mới xét thông tin còn cập nhật hay đã cũ.",
    "Tính chính xác": "Tính chính xác xét dữ kiện có đúng thực tế hay không.",
    "Tính đầy đủ": "Tính đầy đủ xét có thiếu dữ kiện cần thiết hay không."
  },
  "04-009": {
    "Tiêu đề": "Tiêu đề tóm tắt chủ đề của thư.",
    "Cc": "Cc gửi bản sao và để người nhận khác thấy địa chỉ này.",
    "Bcc": "Bcc ẩn địa chỉ người nhận bản sao với những người nhận khác."
  },
  "04-010": {
    "Bcc": "Bcc ẩn địa chỉ người nhận bản sao với những người nhận khác.",
    "To": "To dành cho người nhận chính.",
    "Tiêu đề": "Tiêu đề tóm tắt chủ đề của thư."
  },
  "04-011": {
    "Tiêu đề": "Tiêu đề tóm tắt chủ đề của thư.",
    "To": "To dành cho người nhận chính.",
    "Cc": "Cc gửi bản sao và để người nhận khác thấy địa chỉ này."
  },
  "04-012": {
    "Bcc": "Bcc ẩn địa chỉ người nhận bản sao với những người nhận khác.",
    "Cc": "Cc gửi bản sao và để người nhận khác thấy địa chỉ này.",
    "To": "To dành cho người nhận chính."
  },
  "04-017": {
    "Nhận xét": "Quyền này cho phép để lại góp ý cạnh đoạn văn mà không sửa trực tiếp nội dung.",
    "Chỉnh sửa": "Quyền này cho phép thay cả nội dung gốc, rộng hơn quyền đọc hay góp ý.",
    "Lịch sử phiên bản": "Đây là nơi tìm các bản cũ, không phải quyền làm việc trên bản hiện tại."
  },
  "04-018": {
    "Lịch sử phiên bản": "Đây là nơi tìm các bản cũ, không phải quyền làm việc trên bản hiện tại.",
    "Chỉnh sửa": "Quyền này cho phép thay cả nội dung gốc, rộng hơn quyền đọc hay góp ý.",
    "Xem": "Em chỉ đọc được, không thể viết góp ý hoặc thay nội dung."
  },
  "04-019": {
    "Lịch sử phiên bản": "Đây là nơi tìm các bản cũ, không phải quyền làm việc trên bản hiện tại.",
    "Nhận xét": "Quyền này cho phép để lại góp ý cạnh đoạn văn mà không sửa trực tiếp nội dung.",
    "Xem": "Em chỉ đọc được, không thể viết góp ý hoặc thay nội dung."
  },
  "04-020": {
    "Xem": "Em chỉ đọc được, không thể viết góp ý hoặc thay nội dung.",
    "Chỉnh sửa": "Quyền này cho phép thay cả nội dung gốc, rộng hơn quyền đọc hay góp ý.",
    "Nhận xét": "Quyền này cho phép để lại góp ý cạnh đoạn văn mà không sửa trực tiếp nội dung."
  },
  "04-025": {
    "Mạng xã hội": "Mạng xã hội tập trung vào hồ sơ, theo dõi và bảng tin của từng người.",
    "Email đính kèm": "Thư đính kèm gửi một bản tệp tới hộp thư, tách khỏi cuộc trò chuyện nhóm.",
    "Diễn đàn theo chủ đề": "Diễn đàn lưu từng chủ đề và gom phản hồi vào luồng riêng để đọc lại."
  },
  "04-026": {
    "Email đính kèm": "Thư đính kèm gửi một bản tệp tới hộp thư, tách khỏi cuộc trò chuyện nhóm.",
    "Mạng xã hội": "Mạng xã hội tập trung vào hồ sơ, theo dõi và bảng tin của từng người.",
    "Tin nhắn nhóm": "Tin nhắn nhóm phù hợp với trao đổi nhanh trong một cuộc trò chuyện chung."
  },
  "04-027": {
    "Diễn đàn theo chủ đề": "Diễn đàn lưu từng chủ đề và gom phản hồi vào luồng riêng để đọc lại.",
    "Mạng xã hội": "Mạng xã hội tập trung vào hồ sơ, theo dõi và bảng tin của từng người.",
    "Tin nhắn nhóm": "Tin nhắn nhóm phù hợp với trao đổi nhanh trong một cuộc trò chuyện chung."
  },
  "04-028": {
    "Email đính kèm": "Thư đính kèm gửi một bản tệp tới hộp thư, tách khỏi cuộc trò chuyện nhóm.",
    "Diễn đàn theo chủ đề": "Diễn đàn lưu từng chủ đề và gom phản hồi vào luồng riêng để đọc lại.",
    "Tin nhắn nhóm": "Tin nhắn nhóm phù hợp với trao đổi nhanh trong một cuộc trò chuyện chung."
  },
  "05-001": {
    "Dùng ngày sinh kèm tên": "Người biết tên và sinh nhật có thể đoán cả hai phần.",
    "Dùng chung một mật khẩu dài": "Mật khẩu dài vẫn mở được cả ba tài khoản nếu bị lộ một lần.",
    "Chỉ đổi số cuối theo thứ tự": "Biết đuôi 1, người khác có thể thử ngay đuôi 2 và 3."
  },
  "05-002": {
    "Công khai danh tính": "OTP dùng riêng để xác nhận một thao tác. Công khai mã có thể khiến người khác xác nhận thay em.",
    "Thay tên tài khoản": "Tên tài khoản giúp xác định ai đăng nhập. OTP dùng để kiểm tra lần đăng nhập đó.",
    "Lưu tệp dự phòng": "Mã dùng một lần không chứa bản sao của tệp."
  },
  "05-003": {
    "Bấm xác nhận để hết báo": "Bấm xác nhận có thể duyệt chính lần đăng nhập em không yêu cầu.",
    "Đăng ảnh mã hỏi nhóm": "Ai nhìn thấy ảnh cũng đọc được mã khi mã còn hiệu lực.",
    "Gửi mã cho người tự xưng hỗ trợ": "Tên hiển thị hỗ trợ không chứng minh danh tính. Đưa mã có thể giúp họ đăng nhập."
  },
  "05-004": {
    "Để mở hộp thư": "Người ngồi sau có thể đọc thư ngay vì phiên đăng nhập vẫn mở.",
    "Lưu mật khẩu trong máy": "Máy dùng chung có thể tự điền mật khẩu cho người tiếp theo.",
    "Chỉ thu nhỏ cửa sổ": "Thu nhỏ chỉ giấu cửa sổ. Mở lại là thấy hộp thư."
  },
  "05-009": {
    "Trả lời bằng mã xác nhận": "Gửi mã có thể giúp người nhắn hoàn tất thao tác bằng tài khoản của em.",
    "Gửi liên kết sang nhóm khác": "Chuyển tiếp làm nhiều bạn có nguy cơ bấm nhầm cùng liên kết.",
    "Đăng nhập ngay": "Trang giả có thể nhận được mật khẩu ngay khi em nhập."
  },
  "05-010": {
    "Có ngày gửi": "Thư giả cũng tự ghi được ngày gửi.",
    "Ghi tên người nhận": "Người gửi có thể biết tên em từ thông tin công khai.",
    "Viết đủ dấu tiếng Việt": "Người viết thư giả vẫn có thể viết đúng chính tả."
  },
  "05-011": {
    "Chỉ xóa tin nhắn": "Xóa tin ở máy em không xóa mật khẩu đã gửi cho người khác.",
    "Chỉ đổi ảnh đại diện": "Ảnh đại diện thay đổi nhưng mật khẩu bị lộ vẫn còn dùng được.",
    "Đợi lần sau đăng nhập": "Trong lúc em chờ, người khác có thể đăng nhập trước."
  },
  "05-012": {
    "Gửi giấy tờ cho tài khoản nhắn trước": "Người chủ động nhắn chưa chắc thuộc bộ phận hỗ trợ. Giấy tờ gửi nhầm có thể bị lợi dụng.",
    "Thuê người lạ qua bình luận": "Bình luận hứa lấy lại tài khoản không chứng minh người đó có quyền hỗ trợ.",
    "Đăng công khai mật khẩu cũ": "Mật khẩu cũ có thể vẫn được dùng ở dịch vụ khác. Đăng lên còn làm lộ thêm thông tin."
  },
  "05-017": {
    "Phần mềm trình chiếu": "Công dụng chính của phần mềm này là chiếu các trang nội dung.",
    "Trình đọc PDF": "Đọc PDF là chức năng xem tài liệu, không phải tên gọi chung của phần mềm gây hại.",
    "Hệ điều hành": "Hệ điều hành quản lí phần cứng và cung cấp môi trường chạy ứng dụng."
  },
  "05-018": {
    "Đổi đuôi rồi mở": "Đổi tên đuôi không loại bỏ các lệnh nguy hiểm bên trong.",
    "Chạy thử rồi xóa": "Tệp có thể gây hại ngay lúc chạy, trước khi em kịp xóa.",
    "Gửi bạn chạy hộ": "Chuyển cho bạn chạy chỉ chuyển nguy cơ sang máy của bạn."
  },
  "05-019": {
    "Lưu lối tắt đến tệp cũ": "Lối tắt chỉ ghi đường dẫn. Ổ hỏng thì đường dẫn không còn mở được tệp.",
    "Đổi tên tài khoản": "Tên tài khoản mới không khôi phục dữ liệu trên ổ hỏng.",
    "Đổi phông chữ": "Phông chữ chỉ đổi cách hiện chữ khi còn mở được tệp."
  },
  "05-020": {
    "Lưu thêm một lối tắt": "Lối tắt vẫn mở đúng phiên bản cũ.",
    "Đổi hình nền": "Hình nền chỉ đổi giao diện máy.",
    "Tắt thông báo vĩnh viễn": "Tắt thông báo có thể khiến em bỏ lỡ bản sửa lỗi, không cài được bản đó."
  },
  "05-023": {
    "Tự cô lập và giấu mọi người": "Giữ kín khiến người lớn đáng tin cậy khó biết để giúp em.",
    "Đăng thông tin riêng của đối phương": "Công khai thông tin riêng khiến thêm người bị tổn hại và mâu thuẫn dễ tăng.",
    "Đáp trả bằng lời xúc phạm": "Lời xúc phạm thường kéo dài cuộc cãi vã và có thể bị phát tán."
  },
  "05-024": {
    "Bỏ vận động để xem thêm": "Bỏ vận động làm em ngồi lâu hơn, không tạo thời gian nghỉ.",
    "Bật thông báo suốt đêm": "Thông báo có thể liên tục làm gián đoạn giấc ngủ.",
    "Để video tự chạy tới sáng": "Video tự chạy khiến em khó dừng đúng giờ."
  },
  "05-025": {
    "Chuyển sang tài khoản khác để nói tiếp": "Đổi tài khoản vẫn giữ liên lạc với người đang xin thông tin riêng.",
    "Gửi địa chỉ rồi xóa": "Người nhận có thể lưu địa chỉ trước khi em xóa.",
    "Gửi lịch đi học thay thế": "Lịch học cũng tiết lộ lúc nào em có mặt ở đâu."
  },
  "05-026": {
    "Đổi nhạc nền": "Nhạc khác đi nhưng cùng những người đó vẫn xem được ảnh.",
    "Đặt tên album ngắn": "Tên album ngắn hơn không làm thay đổi quyền truy cập.",
    "Tăng độ sáng ảnh": "Ảnh sáng hơn chỉ thay đổi nội dung hiển thị."
  },
  "06-001": {
    "Người xem": "Nhìn thấy tác phẩm không có nghĩa là đã sáng tạo ra nó.",
    "Người tải xuống": "Tải xuống tạo bản sao, không biến người tải thành tác giả.",
    "Người chuyển tiếp": "Chuyển tiếp chỉ đưa tác phẩm đến người xem mới."
  },
  "06-002": {
    "Đăng công khai không hỏi thêm": "Đăng công khai vượt quá phạm vi lớp học được cho phép.",
    "Xóa tên tác giả rồi chiếu": "Xóa tên làm mất đúng phần ghi công mà tác giả yêu cầu.",
    "Bán bản in": "Quyền chiếu trong lớp không bao gồm quyền bán tranh."
  },
  "06-003": {
    "Đổi tên tệp": "Tên tệp mới không làm thay đổi quyền sử dụng tranh.",
    "Tăng độ phân giải": "Ảnh rõ hơn vẫn chịu điều kiện sử dụng ban đầu.",
    "Chụp màn hình rồi đăng": "Chụp màn hình tạo bản sao, không cấp thêm quyền đăng."
  },
  "06-004": {
    "Tên bạn tải xuống": "Người tải xuống có thể không phải người sáng tác.",
    "Chỉ màu nền": "Nhiều ảnh cùng màu nền, em không thể lần ra đúng nguồn chỉ từ màu.",
    "Kích thước cửa sổ": "Cửa sổ có thể đổi kích thước mỗi lần mở cùng một ảnh."
  },
  "06-009": {
    "Thêm tên tác giả": "Ghi công vẫn để nguyên số điện thoại trên bảng.",
    "Đổi tiêu đề": "Tiêu đề nằm ngoài phần ảnh chứa số điện thoại.",
    "Tăng độ nét": "Tăng độ nét còn có thể khiến người khác đọc số dễ hơn."
  },
  "06-010": {
    "Gắn tên bạn vào ảnh": "Gắn tên còn giúp nhận diện bạn dễ hơn, chưa thể hiện sự đồng ý của bạn.",
    "Đăng vì người chụp đã đồng ý": "Người chụp và người xuất hiện trong ảnh là hai người có thể có ý kiến khác nhau.",
    "Phóng to khuôn mặt": "Phóng to khiến bạn dễ bị nhận diện hơn."
  },
  "06-011": {
    "Chỉ nghe âm thanh": "Nghe nhạc không giúp em phát hiện số điện thoại viết nhỏ trên ảnh.",
    "Chỉ đọc tên tệp": "Tên tệp không liệt kê từng chi tiết trên ảnh.",
    "Đóng mọi bản xem trước": "Đóng bản xem trước khiến em bỏ mất cơ hội kiểm tra hình."
  },
  "06-012": {
    "Số lượt thích trong nhóm": "Thích ảnh trong nhóm không đồng nghĩa đồng ý cho đăng ngoài nhóm.",
    "Tên hãng điện thoại": "Hãng điện thoại không cho biết ai đồng ý xuất hiện công khai.",
    "Tỉ lệ pin lúc chụp": "Dung lượng pin không liên quan đến quyền sử dụng ảnh."
  },
  "06-017": {
    "“Xóa hết đi.”": "Xóa cả bảng sẽ mất cả dữ liệu đúng. Chỉ cần sửa điểm cuối vùng cộng.",
    "“Bạn lúc nào cũng sai.”": "Câu này phê phán người làm mà chưa chỉ ra ô bị thiếu.",
    "“Đừng làm nữa.”": "Dừng làm vẫn để công thức thiếu C6."
  },
  "06-018": {
    "Chân trang": "Chân trang là vùng cuối trang giấy, không ghi lại hoạt động trên mạng.",
    "Địa chỉ ô": "Địa chỉ ô cho biết vị trí như B3 trong bảng tính.",
    "Thư mục gốc": "Thư mục gốc là điểm đầu cây thư mục, không phải lịch sử tương tác trực tuyến."
  },
  "06-019": {
    "Sửa tên người đăng": "Đổi tên không thay đổi việc em có được phép chia sẻ hay chưa.",
    "Thêm tiêu đề giật gân": "Tiêu đề thu hút có thể khiến nhiều người thấy tin trước khi được phép.",
    "Đăng trước rồi hỏi sau": "Người khác có thể lưu bản sao ngay trước khi em kịp hỏi."
  },
  "06-020": {
    "Chuột hết pin": "Chuột mất nguồn làm gián đoạn thao tác, chưa tạo bản sao nào.",
    "Máy in hết giấy": "Máy in hết giấy khiến việc in dừng lại, chưa cho thấy dữ liệu bị chuyển đi.",
    "Màn hình giảm sáng": "Độ sáng thay đổi nhưng không tạo thêm bản tin."
  },
  "06-025": {
    "Tên ổ đĩa": "Tên ổ chỉ cho em biết nơi lưu.",
    "Tên người tải gần nhất": "Người tải gần nhất có thể chỉ giữ một bản sao.",
    "Tên ứng dụng nhắn tin": "Ứng dụng vận chuyển ảnh chứ không sáng tạo ra ảnh."
  },
  "06-026": {
    "Sai định dạng số": "Đổi định dạng số chỉ thay cách hiện con số. Vấn đề nằm ở người được ghi tên.",
    "Sai đường dẫn": "Ngay cả khi đường dẫn đúng, tự nhận đoạn văn của bạn vẫn sai.",
    "Thiếu bộ nhớ": "Máy có đủ bộ nhớ cũng không làm em thành tác giả đoạn văn đó."
  },
  "06-027": {
    "Địa chỉ nhà toàn bộ lớp": "Chia việc chỉ cần biết ai phụ trách việc nào, không cần biết nhà từng bạn.",
    "Mật khẩu của trưởng nhóm": "Mật khẩu cho phép truy cập tài khoản, vượt xa nhu cầu phân công.",
    "Ảnh giấy tờ từng người": "Ảnh giấy tờ lộ nhiều thông tin riêng không cần cho việc nhóm."
  },
  "06-028": {
    "Xóa nguồn gốc rồi đăng lại": "Xóa nguồn làm bạn đọc khó kiểm tra, thông tin sai vẫn còn.",
    "Đổ lỗi cho người đọc": "Trách người đọc không giúp họ biết nội dung nào cần sửa.",
    "Chuyển tin sang nhiều nhóm hơn": "Càng chuyển nhiều, càng có thêm người nhận thông báo sai."
  },
  "07-001": {
    "Ctrl + Enter": "Ctrl + Enter chèn ngắt trang.",
    "Ctrl + E": "Ctrl + E căn giữa đoạn văn.",
    "Ctrl + Z": "Ctrl + Z hoàn tác thao tác vừa thực hiện."
  },
  "07-002": {
    "Ctrl + Enter": "Ctrl + Enter chèn ngắt trang.",
    "Ctrl + Z": "Ctrl + Z hoàn tác thao tác vừa thực hiện.",
    "Ctrl + B": "Ctrl + B bật hoặc tắt chữ đậm."
  },
  "07-003": {
    "Ctrl + Z": "Ctrl + Z hoàn tác thao tác vừa thực hiện.",
    "Ctrl + E": "Ctrl + E căn giữa đoạn văn.",
    "Ctrl + B": "Ctrl + B bật hoặc tắt chữ đậm."
  },
  "07-004": {
    "Ctrl + Enter": "Ctrl + Enter chèn ngắt trang.",
    "Ctrl + B": "Ctrl + B bật hoặc tắt chữ đậm.",
    "Ctrl + E": "Ctrl + E căn giữa đoạn văn."
  },
  "07-009": {
    "Danh sách dấu đầu dòng": "Các dấu chấm chỉ tách những ý ngang hàng, không thể hiện bước trước hay sau.",
    "Bảng": "Bảng đặt các thông tin liên quan trên cùng một hàng để em đối chiếu theo cột.",
    "Chân trang": "Chân trang là vùng nằm ở mép dưới trang giấy, thường đặt số trang."
  },
  "07-010": {
    "Bảng": "Bảng đặt các thông tin liên quan trên cùng một hàng để em đối chiếu theo cột.",
    "Danh sách đánh số": "Các số 1, 2, 3 cho người đọc biết thứ tự từng mục.",
    "Chân trang": "Chân trang là vùng nằm ở mép dưới trang giấy, thường đặt số trang."
  },
  "07-011": {
    "Chân trang": "Chân trang là vùng nằm ở mép dưới trang giấy, thường đặt số trang.",
    "Danh sách dấu đầu dòng": "Các dấu chấm chỉ tách những ý ngang hàng, không thể hiện bước trước hay sau.",
    "Danh sách đánh số": "Các số 1, 2, 3 cho người đọc biết thứ tự từng mục."
  },
  "07-012": {
    "Danh sách đánh số": "Các số 1, 2, 3 cho người đọc biết thứ tự từng mục.",
    "Bảng": "Bảng đặt các thông tin liên quan trên cùng một hàng để em đối chiếu theo cột.",
    "Danh sách dấu đầu dòng": "Các dấu chấm chỉ tách những ý ngang hàng, không thể hiện bước trước hay sau."
  },
  "07-017": {
    "Chủ đề": "Chủ đề là bộ màu, phông và hiệu ứng dùng chung cho bài chiếu.",
    "Hiệu ứng chuyển trang": "Hiệu ứng này chỉ xuất hiện lúc chuyển từ trang chiếu này sang trang chiếu khác.",
    "Bản mẫu": "Bản mẫu là cả tệp làm sẵn để tạo bài mới, có thể chứa cả nội dung ví dụ."
  },
  "07-018": {
    "Bố cục": "Bố cục quy định vị trí các khung trên một trang chiếu.",
    "Hiệu ứng chuyển trang": "Hiệu ứng này chỉ xuất hiện lúc chuyển từ trang chiếu này sang trang chiếu khác.",
    "Bản mẫu": "Bản mẫu là cả tệp làm sẵn để tạo bài mới, có thể chứa cả nội dung ví dụ."
  },
  "07-019": {
    "Hiệu ứng chuyển trang": "Hiệu ứng này chỉ xuất hiện lúc chuyển từ trang chiếu này sang trang chiếu khác.",
    "Chủ đề": "Chủ đề là bộ màu, phông và hiệu ứng dùng chung cho bài chiếu.",
    "Bố cục": "Bố cục quy định vị trí các khung trên một trang chiếu."
  },
  "07-020": {
    "Bản mẫu": "Bản mẫu là cả tệp làm sẵn để tạo bài mới, có thể chứa cả nội dung ví dụ.",
    "Chủ đề": "Chủ đề là bộ màu, phông và hiệu ứng dùng chung cho bài chiếu.",
    "Bố cục": "Bố cục quy định vị trí các khung trên một trang chiếu."
  },
  "07-025": {
    "Bài trình chiếu": "Các trang chiếu lần lượt hỗ trợ người nói trước khán giả.",
    "Văn bản chi tiết": "Văn bản trình bày thành đoạn để người đọc tự đọc và tra cứu.",
    "Bảng tính": "Điểm mạnh của bảng tính là tính toán và cập nhật kết quả theo các ô."
  },
  "07-026": {
    "Bài trình chiếu": "Các trang chiếu lần lượt hỗ trợ người nói trước khán giả.",
    "Sơ đồ tư duy": "Sơ đồ tách ý thành các nhánh quanh một chủ đề, thường chỉ ghi từ khóa.",
    "Bảng tính": "Điểm mạnh của bảng tính là tính toán và cập nhật kết quả theo các ô."
  },
  "07-027": {
    "Sơ đồ tư duy": "Sơ đồ tách ý thành các nhánh quanh một chủ đề, thường chỉ ghi từ khóa.",
    "Văn bản chi tiết": "Văn bản trình bày thành đoạn để người đọc tự đọc và tra cứu.",
    "Bảng tính": "Điểm mạnh của bảng tính là tính toán và cập nhật kết quả theo các ô."
  },
  "07-028": {
    "Bài trình chiếu": "Các trang chiếu lần lượt hỗ trợ người nói trước khán giả.",
    "Văn bản chi tiết": "Văn bản trình bày thành đoạn để người đọc tự đọc và tra cứu.",
    "Sơ đồ tư duy": "Sơ đồ tách ý thành các nhánh quanh một chủ đề, thường chỉ ghi từ khóa."
  },
  "08-001": {
    "12C": "Em viết hàng trước cột. Hãy chuyển C ra trước 12.",
    "12:C": "Dấu hai chấm để nối hai đầu vùng. Em còn viết ngược thứ tự hàng và cột.",
    "C:12": "C và 12 cùng chỉ một ô nên em ghép liền, không chèn dấu hai chấm."
  },
  "08-002": {
    "D1, D2, D3": "Em bắt đầu sớm một hàng ở D1 nên thiếu D4.",
    "D2, E2, F2": "Em đi ngang sang cột E và F trong khi cả hai đầu vùng đều ở cột D.",
    "D2 và D4": "Em mới lấy hai đầu mà bỏ sót ô D3 ở giữa."
  },
  "08-003": {
    "Dấu hai chấm": "Dấu hai chấm nối hai ô như A1:A3 để chỉ một vùng.",
    "Dấu ngoặc đóng": "Dấu này khép lại nhóm đã mở như trong SUM(A1:A3).",
    "Dấu phần trăm": "Dấu % biến 5% thành 5 phần trăm, không báo bắt đầu công thức."
  },
  "08-004": {
    "Đổi tên trang tính": "Tên trang ở thẻ bên dưới, đổi tên không làm cột rộng hơn.",
    "Thay công thức bằng 0": "Gõ 0 đè lên công thức làm mất cách tính cũ.",
    "Xóa ô": "Xóa ô làm mất dữ liệu trong khi em chỉ cần thêm chỗ để hiện số."
  },
  "09-001": {
    "Biểu đồ đường": "Biểu đồ đường nối các điểm để thể hiện xu hướng.",
    "Biểu đồ tròn": "Biểu đồ tròn thể hiện các phần trong một tổng thể.",
    "Bộ lọc": "Bộ lọc tạm ẩn các hàng không thỏa điều kiện."
  },
  "09-002": {
    "Biểu đồ tròn": "Biểu đồ tròn thể hiện các phần trong một tổng thể.",
    "Bộ lọc": "Bộ lọc tạm ẩn các hàng không thỏa điều kiện.",
    "Biểu đồ cột": "Biểu đồ cột so sánh độ lớn giữa các nhóm."
  },
  "09-003": {
    "Biểu đồ đường": "Biểu đồ đường nối các điểm để thể hiện xu hướng.",
    "Bộ lọc": "Bộ lọc tạm ẩn các hàng không thỏa điều kiện.",
    "Biểu đồ cột": "Biểu đồ cột so sánh độ lớn giữa các nhóm."
  },
  "09-004": {
    "Biểu đồ đường": "Biểu đồ đường nối các điểm để thể hiện xu hướng.",
    "Biểu đồ tròn": "Biểu đồ tròn thể hiện các phần trong một tổng thể.",
    "Biểu đồ cột": "Biểu đồ cột so sánh độ lớn giữa các nhóm."
  },
  "09-009": {
    "D$7": "Dấu $ đứng trước 7 chỉ giữ hàng. Kéo ngang thì D vẫn đổi.",
    "$D7": "Dấu $ đứng trước D chỉ giữ cột. Kéo xuống thì 7 vẫn đổi.",
    "D7": "Không có dấu $ nên kéo chéo một ô sẽ biến D7 thành E8."
  },
  "09-010": {
    "Cả hai": "Thử kéo chéo một ô. B thành C nhưng $3 vẫn là $3.",
    "Không phần nào": "Chữ B không có dấu $ phía trước nên kéo sang phải sẽ thành C.",
    "Chỉ hàng": "Em đang giữ ngược phần cần giữ. Dấu $ nằm ngay trước 3 nên hàng 3 đứng yên."
  },
  "09-011": {
    "A$2": "Em đã chuyển dấu $ từ trước A sang trước 2. Sao chép không dời dấu khóa như vậy.",
    "$B1": "Kéo xuống chỉ đổi hàng, em lại đổi cột A đã khóa sang B.",
    "$A$1": "Em thêm dấu $ trước 1 trong khi đề không khóa hàng."
  },
  "09-012": {
    "$F1": "Kéo xuống một ô sẽ thành $F2 nên mất vị trí F1.",
    "F$1": "Kéo sang phải một ô sẽ thành G$1 vì cột F còn tự do.",
    "F1": "Kéo chéo xuống phải một ô sẽ thành G2, cả hai phần đều lệch."
  },
  "10-001": {
    "Đầu ra": "Đây là kết quả sau khi xử lí, chẳng hạn điểm trung bình 7.",
    "Chương trình": "Chương trình là các lệnh đã viết bằng ngôn ngữ để máy thực hiện.",
    "Thuật toán": "Thuật toán là cách giải theo từng bước, em có thể mô tả nó bằng lời."
  },
  "10-002": {
    "Thuật toán": "Thuật toán là cách giải theo từng bước, em có thể mô tả nó bằng lời.",
    "Chương trình": "Chương trình là các lệnh đã viết bằng ngôn ngữ để máy thực hiện.",
    "Đầu vào": "Đây là dữ liệu đã cho trước khi tính, chẳng hạn hai điểm 8 và 6."
  },
  "10-003": {
    "Đầu ra": "Đây là kết quả sau khi xử lí, chẳng hạn điểm trung bình 7.",
    "Chương trình": "Chương trình là các lệnh đã viết bằng ngôn ngữ để máy thực hiện.",
    "Đầu vào": "Đây là dữ liệu đã cho trước khi tính, chẳng hạn hai điểm 8 và 6."
  },
  "10-004": {
    "Đầu ra": "Đây là kết quả sau khi xử lí, chẳng hạn điểm trung bình 7.",
    "Đầu vào": "Đây là dữ liệu đã cho trước khi tính, chẳng hạn hai điểm 8 và 6.",
    "Thuật toán": "Thuật toán là cách giải theo từng bước, em có thể mô tả nó bằng lời."
  },
  "10-005": {
    "Hình chữ nhật": "Hình chữ nhật biểu diễn bước xử lí.",
    "Hình bầu dục": "Hình bầu dục đánh dấu bắt đầu hoặc kết thúc.",
    "Hình bình hành": "Hình bình hành biểu diễn nhập hoặc xuất dữ liệu."
  },
  "10-006": {
    "Hình bầu dục": "Hình bầu dục đánh dấu bắt đầu hoặc kết thúc.",
    "Hình thoi": "Hình thoi dùng để xét điều kiện.",
    "Hình chữ nhật": "Hình chữ nhật biểu diễn bước xử lí."
  },
  "10-007": {
    "Hình thoi": "Hình thoi dùng để xét điều kiện.",
    "Hình bình hành": "Hình bình hành biểu diễn nhập hoặc xuất dữ liệu.",
    "Hình bầu dục": "Hình bầu dục đánh dấu bắt đầu hoặc kết thúc."
  },
  "10-008": {
    "Hình chữ nhật": "Hình chữ nhật biểu diễn bước xử lí.",
    "Hình bình hành": "Hình bình hành biểu diễn nhập hoặc xuất dữ liệu.",
    "Hình thoi": "Hình thoi dùng để xét điều kiện."
  },
  "11-001": {
    "Chỉ đọc ô cuối": "Đích có thể ở ô đầu, em chỉ xem ô cuối sẽ bỏ sót.",
    "Sắp xếp rồi lấy vị trí mới": "Sắp xếp làm đổi vị trí gốc nên em không còn biết lần xuất hiện đầu trong dãy ban đầu.",
    "Bỏ nửa trái ngay": "Khi dãy chưa có thứ tự, đích có thể nằm ngay trong nửa bị bỏ."
  },
  "11-002": {
    "Dãy có số phần tử lẻ": "Với bốn số 1, 2, 3, 4 em vẫn chọn được vị trí giữa là 2 nếu làm tròn xuống.",
    "Mọi giá trị khác nhau": "Dãy 3, 1, 2 có các số khác nhau nhưng chưa tăng. Ngược lại 1, 1, 2 vẫn tìm được.",
    "Mọi số đều chẵn": "Dãy 1, 3, 5 toàn số lẻ vẫn có thứ tự để tìm nhị phân."
  },
  "11-003": {
    "M = L": "Với L = 2 và R = 3, M cũng bằng 2 nhưng còn hai ô.",
    "L = R": "Hai biên trùng nhau vẫn còn đúng một ô phải kiểm tra.",
    "L < R": "Biên trái nhỏ hơn biên phải nghĩa là vẫn còn ít nhất hai ô."
  },
  "11-004": {
    "R = M + 1": "M + 1 nằm bên phải ô đã quá lớn, khoảng mới vẫn giữ ô M.",
    "L = R + 1": "Em làm khoảng rỗng ngay nên có thể bỏ sót đích ở nửa trái.",
    "L = M + 1": "Tăng L lên quá M loại luôn nửa trái, chính là nơi có thể còn đích."
  },
  "12-001": {
    "Lấy trung bình": "Trung bình của 2 và 8 là 5, thậm chí không có trong dãy để đổi.",
    "Xóa phần tử cuối": "Xóa làm mất dữ liệu. Sắp xếp phải giữ đủ số ban đầu.",
    "Đổi mọi cặp kề nhau": "Đổi theo từng cặp kề là cách của nổi bọt, còn ở đây em tìm một vị trí để đổi."
  },
  "12-002": {
    "Số ở giữa ban đầu": "Trong dãy 3, 1, 2 số giữa là 1, sau lượt đầu số cuối lại là 3.",
    "Luôn là số đầu": "Với 1, 3, 2, số đầu là 1 nhưng số đi tới cuối là 3.",
    "Số nhỏ nhất": "Khi gặp cặp 5, 2 em đổi thành 2, 5. Số nhỏ đi sang trái, không đi về cuối."
  },
  "12-003": {
    "2 và 7": "2 nhỏ hơn 7 nên cặp đã tăng. Đổi sẽ thành 7, 2.",
    "6 và 6": "Hai số bằng nhau nên điều kiện 6 > 6 sai.",
    "1 và 5": "1 đứng trước 5 đã đúng thứ tự tăng. Đổi sẽ làm số lớn đứng trước."
  },
  "12-004": {
    "2": "Em chọn 2, cao hơn kết quả cần tìm 1 lần. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 2 lần. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "Bằng số phần tử": "Khi dò nhiều phần tử, em chỉ ghi nhớ vị trí nhỏ nhất. Số lần dò không phải số lần đổi."
  },
  "13-001": {
    "Khối phát âm thanh": "Phát âm thanh là hành động sau khi kịch bản đã chạy, không nhận sự kiện bấm cờ.",
    "Khối thay đổi biến": "Đổi biến chỉ điều chỉnh giá trị được lưu, không phát hiện thao tác bấm cờ.",
    "Khối so sánh": "So sánh cho kết quả đúng hoặc sai, chưa khởi động kịch bản."
  },
  "13-002": {
    "Thay đổi điểm một lượng 0": "Nếu đang có 7 điểm thì cộng 0 vẫn là 7, em cần thay hẳn 7 bằng 0.",
    "Đợi 0 giây": "Đợi 0 giây chỉ liên quan thời gian, số điểm vẫn giữ nguyên.",
    "Nói điểm": "Nói điểm chỉ đọc giá trị hiện tại cho em thấy mà không ghi giá trị mới."
  },
  "13-003": {
    "Tệp ảnh": "Tệp ảnh chứa hình. Phép so sánh chỉ kiểm tra có đạt mốc 5 hay không.",
    "Âm thanh": "Máy chưa nhận lệnh phát tiếng nào, nó chỉ xét điều kiện.",
    "Văn bản tự do": "Chữ “Đúng” khi viết thành văn bản khác với giá trị logic mà khối điều kiện sử dụng."
  },
  "13-004": {
    "Lặp lại 3 lần": "Ba lượt có thể hết trước khi điều kiện đúng hoặc còn thừa khi điều kiện đã đúng.",
    "Lặp mãi mãi": "Lặp mãi mãi không tự thoát lúc điều kiện đúng để chạy lệnh kế tiếp.",
    "Đặt biến": "Đặt biến ghi giá trị xong sẽ đi tiếp, không chờ điều kiện."
  },
  "14-001": {
    "Xe không có kích thước": "Xe có chiều dài vẫn đi đều được. Em có thể theo dõi một điểm cố định trên xe.",
    "Xe luôn dừng khi hết một giây": "Xe đang chạy mà dừng lại thì vận tốc thay đổi, không còn đều trong cả khoảng.",
    "Đường luôn đông": "Đường đông không đảm bảo xe giữ nguyên vận tốc."
  },
  "14-002": {
    "Đổi cả thời gian lẫn vận tốc": "Hai đại lượng cùng đổi khiến em không biết quãng đường thay đổi do vận tốc hay do thời gian.",
    "Chỉ đổi màu xe": "Đổi màu giữ nguyên vận tốc nên không thử được tác động của vận tốc.",
    "Giữ nguyên mọi đại lượng": "Nếu mọi thứ giữ nguyên, em chưa có hai vận tốc khác nhau để so sánh."
  },
  "14-003": {
    "Trình quản lí tệp": "Trình quản lí tệp chỉ giúp em tìm và mở tệp hình.",
    "Word": "Word có thể vẽ tam giác nhưng hình vẽ thông thường không tự cập nhật các phép đo hình học như bài yêu cầu.",
    "Trình đọc PDF": "Đọc hình trong PDF không cho em kéo đỉnh để dựng lại tam giác động."
  },
  "14-004": {
    "Trình duyệt tệp": "Duyệt tệp chỉ giúp tìm tài liệu, không tính kết quả thí nghiệm.",
    "Trình gõ văn bản": "Gõ văn bản giúp ghi dự đoán, không mô phỏng hiện tượng vật lí.",
    "Phần mềm nén": "Nén làm tệp nhỏ hơn chứ không cho em thay thông số thí nghiệm."
  },
  "14-009": {
    "Quản trị hệ thống": "Người quản trị duy trì hệ thống và cấp quyền cho tài khoản.",
    "Phân tích dữ liệu": "Người phân tích dùng dữ liệu đã thu thập để tìm xu hướng và rút ra nhận xét.",
    "Kiểm thử": "Người kiểm thử chạy các trường hợp thử rồi so với kết quả mong đợi để phát hiện lỗi."
  },
  "14-010": {
    "Phát triển phần mềm": "Công việc chính ở đây là xây dựng tính năng và viết mã cho ứng dụng.",
    "Phân tích dữ liệu": "Người phân tích dùng dữ liệu đã thu thập để tìm xu hướng và rút ra nhận xét.",
    "Quản trị hệ thống": "Người quản trị duy trì hệ thống và cấp quyền cho tài khoản."
  },
  "14-011": {
    "Phát triển phần mềm": "Công việc chính ở đây là xây dựng tính năng và viết mã cho ứng dụng.",
    "Kiểm thử": "Người kiểm thử chạy các trường hợp thử rồi so với kết quả mong đợi để phát hiện lỗi.",
    "Phân tích dữ liệu": "Người phân tích dùng dữ liệu đã thu thập để tìm xu hướng và rút ra nhận xét."
  },
  "14-012": {
    "Quản trị hệ thống": "Người quản trị duy trì hệ thống và cấp quyền cho tài khoản.",
    "Kiểm thử": "Người kiểm thử chạy các trường hợp thử rồi so với kết quả mong đợi để phát hiện lỗi.",
    "Phát triển phần mềm": "Công việc chính ở đây là xây dựng tính năng và viết mã cho ứng dụng."
  },
  "14-017": {
    "Tăng âm lượng": "Âm lượng chỉ làm tiếng to hơn hoặc nhỏ hơn, hai bên ảnh vẫn giữ nguyên.",
    "Ghép cảnh": "Ghép cảnh nối các đoạn theo thời gian chứ không bỏ rìa ảnh.",
    "Thu nhỏ toàn ảnh": "Thu nhỏ làm cả ảnh bé đi, em vẫn thấy hai rìa thừa."
  },
  "14-018": {
    "Gộp vĩnh viễn vào nền": "Khi đã gộp, chữ và nền thành một ảnh nên kéo chữ sẽ kéo cả nền.",
    "Trong tên thư mục": "Tên thư mục chỉ giúp tìm tệp, không quyết định vị trí chữ trong ảnh.",
    "Trên rãnh nhạc": "Rãnh nhạc dùng để chỉnh âm thanh, không chứa lớp chữ của ảnh."
  },
  "14-019": {
    "Chỉ tên video": "Tên chỉ là nhãn, không chứa thứ tự cảnh hay vị trí cắt.",
    "Chỉ ảnh thu nhỏ": "Ảnh thu nhỏ chỉ cho thấy một hình đại diện, không lưu các cảnh trên dòng thời gian.",
    "Chỉ tệp âm thanh": "Tệp âm thanh giữ phần tiếng, thiếu hình và vị trí các cảnh."
  },
  "14-020": {
    "Thư mục chỉ có ảnh gốc": "Ảnh gốc chưa có thứ tự, thời lượng hay hiệu ứng của bản đã dựng.",
    "Bản ghi các bước chỉnh sửa": "Các bước chỉnh sửa là hướng dẫn để làm lại, không phải video phát được.",
    "Tệp dự án chưa có tư liệu": "Thiếu tư liệu gốc thì dự án có thể báo mất cảnh khi mở trên máy khác."
  },
  "01-017": {
    "10": "Em chọn 10, thấp hơn kết quả cần tìm 1 đơn vị.",
    "12": "Em chọn 12, cao hơn kết quả cần tìm 1 đơn vị.",
    "13": "Em chọn 13, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "01-018": {
    "1001": "Dãy 1001 có giá trị thập phân là 9, trong khi đề yêu cầu biểu diễn 13.",
    "1011": "Dãy 1011 có giá trị thập phân là 11, trong khi đề yêu cầu biểu diễn 13.",
    "1110": "Dãy 1110 có giá trị thập phân là 14, trong khi đề yêu cầu biểu diễn 13."
  },
  "01-021": {
    "3": "Em chọn 3, thấp hơn kết quả cần tìm 1 byte.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 1 byte.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 2 byte."
  },
  "01-022": {
    "23": "Em chọn 23, thấp hơn kết quả cần tìm 1 bit.",
    "25": "Em chọn 25, cao hơn kết quả cần tìm 1 bit.",
    "26": "Em chọn 26, cao hơn kết quả cần tìm 2 bit."
  },
  "01-023": {
    "15": "Em chọn 15, thấp hơn kết quả cần tìm 1 đơn vị.",
    "17": "Em chọn 17, cao hơn kết quả cần tìm 1 đơn vị.",
    "18": "Em chọn 18, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "01-024": {
    "6": "Em chọn 6, thấp hơn kết quả cần tìm 1 đơn vị.",
    "8": "Em chọn 8, cao hơn kết quả cần tìm 1 đơn vị.",
    "9": "Em chọn 9, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "01-025": {
    "2944": "Em chọn 2944, thấp hơn kết quả cần tìm 128 đơn vị.",
    "3200": "Em chọn 3200, cao hơn kết quả cần tìm 128 đơn vị.",
    "3328": "Em chọn 3328, cao hơn kết quả cần tìm 256 đơn vị."
  },
  "01-026": {
    "5872": "Em chọn 5872, thấp hơn kết quả cần tìm 128 byte.",
    "6128": "Em chọn 6128, cao hơn kết quả cần tìm 128 byte.",
    "6256": "Em chọn 6256, cao hơn kết quả cần tìm 256 byte."
  },
  "08-009": {
    "39": "Em chọn 39, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của SUM trước khi tính.",
    "41": "Em chọn 41, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của SUM trước khi tính.",
    "42": "Em chọn 42, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của SUM trước khi tính."
  },
  "08-010": {
    "8,75": "Em chọn 8,75, cao hơn kết quả cần tìm 0,5 đơn vị. Em dò lại vùng ô trong ngoặc của AVERAGE trước khi tính.",
    "8,0": "Em chọn 8,0, thấp hơn kết quả cần tìm 0,25 đơn vị. Em dò lại vùng ô trong ngoặc của AVERAGE trước khi tính.",
    "8,5": "Em chọn 8,5, cao hơn kết quả cần tìm 0,25 đơn vị. Em dò lại vùng ô trong ngoặc của AVERAGE trước khi tính."
  },
  "08-011": {
    "8": "Em chọn 8, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của MAX trước khi tính.",
    "10": "Em chọn 10, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của MAX trước khi tính.",
    "11": "Em chọn 11, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của MAX trước khi tính."
  },
  "08-012": {
    "6": "Em chọn 6, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của MIN trước khi tính.",
    "8": "Em chọn 8, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của MIN trước khi tính.",
    "9": "Em chọn 9, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của MIN trước khi tính."
  },
  "08-013": {
    "1": "Em chọn 1, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của COUNT trước khi tính.",
    "2": "Em chọn 2, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của COUNT trước khi tính.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 3 đơn vị. Em dò lại vùng ô trong ngoặc của COUNT trước khi tính."
  },
  "08-014": {
    "4": "Em chọn 4, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của COUNTA trước khi tính.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của COUNTA trước khi tính.",
    "7": "Em chọn 7, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của COUNTA trước khi tính."
  },
  "08-015": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của COUNTIF trước khi tính.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của COUNTIF trước khi tính.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của COUNTIF trước khi tính."
  },
  "08-016": {
    "23": "Em chọn 23, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của SUMIF trước khi tính.",
    "25": "Em chọn 25, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của SUMIF trước khi tính.",
    "26": "Em chọn 26, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của SUMIF trước khi tính."
  },
  "08-017": {
    "1": "Em chọn 1, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của COUNTIF trước khi tính.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của COUNTIF trước khi tính.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của COUNTIF trước khi tính."
  },
  "08-018": {
    "18": "Em chọn 18, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của SUMIF trước khi tính.",
    "20": "Em chọn 20, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của SUMIF trước khi tính.",
    "21": "Em chọn 21, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của SUMIF trước khi tính."
  },
  "08-019": {
    "3": "Em chọn 3, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của MAX trước khi tính.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của MAX trước khi tính.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của MAX trước khi tính."
  },
  "08-020": {
    "27": "Em chọn 27, thấp hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của SUM trước khi tính.",
    "29": "Em chọn 29, cao hơn kết quả cần tìm 1 đơn vị. Em dò lại vùng ô trong ngoặc của SUM trước khi tính.",
    "30": "Em chọn 30, cao hơn kết quả cần tìm 2 đơn vị. Em dò lại vùng ô trong ngoặc của SUM trước khi tính."
  },
  "08-021": {
    "0": "Không có nhánh nào trả về 0. Em hãy đọc hai cụm chữ trong ngoặc kép.",
    "8": "8 là số dùng để kiểm tra, còn hai kết quả mà IF có thể hiện đều là chữ.",
    "Ôn": "Nhánh Ôn chỉ chạy khi điểm dưới 8. Dấu bằng trong >= nhận cả 8."
  },
  "08-022": {
    "14": "Em chọn 14, thấp hơn kết quả cần tìm 1 đơn vị.",
    "16": "Em chọn 16, cao hơn kết quả cần tìm 1 đơn vị.",
    "17": "Em chọn 17, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "08-031": {
    "34000": "Em chọn 34000, thấp hơn kết quả cần tìm 1.000 đồng.",
    "36000": "Em chọn 36000, cao hơn kết quả cần tìm 1.000 đồng.",
    "37000": "Em chọn 37000, cao hơn kết quả cần tìm 2.000 đồng."
  },
  "08-032": {
    "56000": "Em chọn 56000, thấp hơn kết quả cần tìm 1.000 đơn vị.",
    "58000": "Em chọn 58000, cao hơn kết quả cần tìm 1.000 đơn vị.",
    "59000": "Em chọn 59000, cao hơn kết quả cần tìm 2.000 đơn vị."
  },
  "09-017": {
    "=B3+$A3+B$1+$A$1": "Chỗ cần kiểm tra là B3. Sau khi sao chép, tham chiếu này phải là C3.",
    "=A1+$A1+A$1+$A$1": "Chỗ cần kiểm tra là A1. Sau khi sao chép, tham chiếu này phải là C3.",
    "=C2+$A2+C$1+$A$1": "Chỗ cần kiểm tra là C2. Sau khi sao chép, tham chiếu này phải là C3."
  },
  "09-018": {
    "=D5*E$1": "Chỗ cần kiểm tra là D5. Sau khi sao chép, tham chiếu này phải là C3.",
    "=B4*C$1": "Chỗ cần kiểm tra là B4. Sau khi sao chép, tham chiếu này phải là C3.",
    "=A2*B$1": "Chỗ cần kiểm tra là A2. Sau khi sao chép, tham chiếu này phải là C3."
  },
  "09-019": {
    "=$B7+E$3": "Chỗ cần kiểm tra là $B7. Sau khi sao chép, tham chiếu này phải là $B4.",
    "=$B8+D$3": "Chỗ cần kiểm tra là $B8. Sau khi sao chép, tham chiếu này phải là $B4.",
    "=$B6+C$3": "Chỗ cần kiểm tra là $B6. Sau khi sao chép, tham chiếu này phải là $B4."
  },
  "09-020": {
    "=SUM(C2:E2)": "Chỗ cần kiểm tra là C2. Sau khi sao chép, tham chiếu này phải là A2.",
    "=SUM(D4:F4)": "Chỗ cần kiểm tra là D4. Sau khi sao chép, tham chiếu này phải là A2.",
    "=SUM(E3:G3)": "Chỗ cần kiểm tra là E3. Sau khi sao chép, tham chiếu này phải là A2."
  },
  "09-021": {
    "=D$2*$A5": "Chỗ cần kiểm tra là D$2. Sau khi sao chép, tham chiếu này phải là E$2.",
    "=C$2*$A6": "Chỗ cần kiểm tra là C$2. Sau khi sao chép, tham chiếu này phải là E$2.",
    "=B$2*$A4": "Chỗ cần kiểm tra là B$2. Sau khi sao chép, tham chiếu này phải là E$2."
  },
  "09-022": {
    "=B2*C2*(1-$F$1)": "Chỗ cần kiểm tra là B2. Sau khi sao chép, tham chiếu này phải là B3.",
    "=D3*E3*(1-$F$1)": "Chỗ cần kiểm tra là D3. Sau khi sao chép, tham chiếu này phải là B3.",
    "=C4*D4*(1-$F$1)": "Chỗ cần kiểm tra là C4. Sau khi sao chép, tham chiếu này phải là B3."
  },
  "09-029": {
    "Chỉ 4": "Em đã bỏ sót tuần 2. Mốc từ 18 trở lên nhận cả đúng 18.",
    "2, 3 và 4": "Tuần 3 chỉ có 15 cuốn nên chưa đạt 18.",
    "1 và 3": "12 và 15 đều dưới 18. Em đang giữ đúng những tuần cần loại."
  },
  "09-030": {
    "4, 3, 2, 1": "Sau 24 phải đến 18 rồi mới đến 15. Em đã đảo tuần 2 và tuần 3.",
    "1, 3, 2, 4": "Thứ tự này cho 12, 15, 18, 24. Em đang xếp tăng.",
    "1, 2, 3, 4": "Em giữ thứ tự thời gian. Tuần 4 có 24 cuốn phải được đưa lên đầu."
  },
  "09-033": {
    "20": "Em chọn 20, thấp hơn kết quả cần tìm 5 đơn vị.",
    "30": "Em chọn 30, cao hơn kết quả cần tìm 5 đơn vị.",
    "35": "Em chọn 35, cao hơn kết quả cần tìm 10 đơn vị."
  },
  "09-034": {
    "34000": "Em chọn 34000, thấp hơn kết quả cần tìm 2.000 đồng.",
    "38000": "Em chọn 38000, cao hơn kết quả cần tìm 2.000 đồng.",
    "40000": "Em chọn 40000, cao hơn kết quả cần tìm 4.000 đồng."
  },
  "10-013": {
    "Đúng – Đúng – Sai": "Em xem lại kết quả thứ 1 (A VÀ B). Em chọn Đúng nhưng VÀ chỉ đúng khi cả hai vế đều đúng.",
    "Sai – Đúng – Đúng": "Em xem lại kết quả thứ 3 (KHÔNG A). Em chọn Đúng nhưng KHÔNG phải đảo giá trị của A.",
    "Sai – Sai – Sai": "Em xem lại kết quả thứ 2 (A HOẶC B). Em chọn Sai nhưng HOẶC đúng khi có ít nhất một vế đúng."
  },
  "10-014": {
    "Sai – Đúng – Đúng": "Em xem lại kết quả thứ 2 (A HOẶC B). Em chọn Đúng nhưng HOẶC đúng khi có ít nhất một vế đúng.",
    "Đúng – Sai – Đúng": "Em xem lại kết quả thứ 1 (A VÀ B). Em chọn Đúng nhưng VÀ chỉ đúng khi cả hai vế đều đúng.",
    "Sai – Sai – Sai": "Em xem lại kết quả thứ 3 (KHÔNG A). Em chọn Sai nhưng KHÔNG phải đảo giá trị của A."
  },
  "10-015": {
    "Sai – Đúng – Sai": "Em xem lại kết quả thứ 1 (A VÀ B). Em chọn Sai nhưng VÀ chỉ đúng khi cả hai vế đều đúng.",
    "Đúng – Sai – Sai": "Em xem lại kết quả thứ 2 (A HOẶC B). Em chọn Sai nhưng HOẶC đúng khi có ít nhất một vế đúng.",
    "Đúng – Đúng – Đúng": "Em xem lại kết quả thứ 3 (KHÔNG A). Em chọn Đúng nhưng KHÔNG phải đảo giá trị của A."
  },
  "10-016": {
    "Sai – Đúng – Sai": "Em xem lại kết quả thứ 3 (KHÔNG A). Em chọn Sai nhưng KHÔNG phải đảo giá trị của A.",
    "Đúng – Đúng – Đúng": "Em xem lại kết quả thứ 1 (A VÀ B). Em chọn Đúng nhưng VÀ chỉ đúng khi cả hai vế đều đúng.",
    "Sai – Sai – Đúng": "Em xem lại kết quả thứ 2 (A HOẶC B). Em chọn Sai nhưng HOẶC đúng khi có ít nhất một vế đúng."
  },
  "10-021": {
    "14": "Em chọn 14, thấp hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "16": "Em chọn 16, cao hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "17": "Em chọn 17, cao hơn kết quả cần tìm 2 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp."
  },
  "10-022": {
    "9": "Em chọn 9, thấp hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "11": "Em chọn 11, cao hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "12": "Em chọn 12, cao hơn kết quả cần tìm 2 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp."
  },
  "10-023": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 2 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp."
  },
  "10-024": {
    "3": "Em chọn 3, thấp hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 2 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp."
  },
  "10-025": {
    "1": "Em chọn 1, cao hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "2": "Em chọn 2, cao hơn kết quả cần tìm 2 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 3 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp."
  },
  "10-026": {
    "4": "Em chọn 4, thấp hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "7": "Em chọn 7, cao hơn kết quả cần tìm 2 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp."
  },
  "11-009": {
    "0": "Em chọn 0, thấp hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "2": "Em chọn 2, cao hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 2 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích."
  },
  "11-010": {
    "3": "Em chọn 3, thấp hơn kết quả cần tìm 1 đơn vị. Em lấy trung bình vị trí đầu và cuối, không lấy trung bình các giá trị.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 1 đơn vị. Em lấy trung bình vị trí đầu và cuối, không lấy trung bình các giá trị.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 2 đơn vị. Em lấy trung bình vị trí đầu và cuối, không lấy trung bình các giá trị."
  },
  "11-011": {
    "23": "Em chọn 23, thấp hơn kết quả cần tìm 1 đơn vị. Em đọc số nằm trong ô cuối được xét, không lấy số thứ tự của ô.",
    "25": "Em chọn 25, cao hơn kết quả cần tìm 1 đơn vị. Em đọc số nằm trong ô cuối được xét, không lấy số thứ tự của ô.",
    "26": "Em chọn 26, cao hơn kết quả cần tìm 2 đơn vị. Em đọc số nằm trong ô cuối được xét, không lấy số thứ tự của ô."
  },
  "11-012": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 2 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích."
  },
  "11-013": {
    "6": "Em chọn 6, thấp hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "8": "Em chọn 8, cao hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "9": "Em chọn 9, cao hơn kết quả cần tìm 2 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích."
  },
  "11-014": {
    "1": "Em chọn 1, thấp hơn kết quả cần tìm 1 đơn vị. Em lấy trung bình vị trí đầu và cuối, không lấy trung bình các giá trị.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 1 đơn vị. Em lấy trung bình vị trí đầu và cuối, không lấy trung bình các giá trị.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 2 đơn vị. Em lấy trung bình vị trí đầu và cuối, không lấy trung bình các giá trị."
  },
  "11-015": {
    "20": "Em chọn 20, thấp hơn kết quả cần tìm 1 đơn vị. Em đọc số nằm trong ô cuối được xét, không lấy số thứ tự của ô.",
    "22": "Em chọn 22, cao hơn kết quả cần tìm 1 đơn vị. Em đọc số nằm trong ô cuối được xét, không lấy số thứ tự của ô.",
    "23": "Em chọn 23, cao hơn kết quả cần tìm 2 đơn vị. Em đọc số nằm trong ô cuối được xét, không lấy số thứ tự của ô."
  },
  "11-016": {
    "1": "Em chọn 1, thấp hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 2 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích."
  },
  "11-017": {
    "3": "Em chọn 3, thấp hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 2 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích."
  },
  "11-018": {
    "4": "Em chọn 4, thấp hơn kết quả cần tìm 1 đơn vị. Em lấy trung bình vị trí đầu và cuối, không lấy trung bình các giá trị.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 1 đơn vị. Em lấy trung bình vị trí đầu và cuối, không lấy trung bình các giá trị.",
    "7": "Em chọn 7, cao hơn kết quả cần tìm 2 đơn vị. Em lấy trung bình vị trí đầu và cuối, không lấy trung bình các giá trị."
  },
  "11-019": {
    "11": "Em chọn 11, thấp hơn kết quả cần tìm 1 đơn vị. Em đọc số nằm trong ô cuối được xét, không lấy số thứ tự của ô.",
    "13": "Em chọn 13, cao hơn kết quả cần tìm 1 đơn vị. Em đọc số nằm trong ô cuối được xét, không lấy số thứ tự của ô.",
    "14": "Em chọn 14, cao hơn kết quả cần tìm 2 đơn vị. Em đọc số nằm trong ô cuối được xét, không lấy số thứ tự của ô."
  },
  "11-020": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 1 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 2 đơn vị. Em đếm mỗi ô được xem đúng một lần, kể cả ô tìm thấy đích."
  },
  "12-009": {
    "5 · 1 · 4 · 3 · 2": "Trong dãy 5 · 1 · 4 · 3 · 2, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 5 nhưng ở đó phải là 1.",
    "2 · 3 · 4 · 5 · 1": "Trong dãy 2 · 3 · 4 · 5 · 1, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 2 nhưng ở đó phải là 1.",
    "2 · 3 · 4 · 1 · 5": "Trong dãy 2 · 3 · 4 · 1 · 5, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 2 nhưng ở đó phải là 1."
  },
  "12-010": {
    "4 · 1 · 2 · 5 · 3": "Trong dãy 4 · 1 · 2 · 5 · 3, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 4 nhưng ở đó phải là 3.",
    "3 · 5 · 2 · 1 · 4": "Trong dãy 3 · 5 · 2 · 1 · 4, hai dãy khác nhau lần đầu ở vị trí 2. Em chọn 5 nhưng ở đó phải là 2.",
    "5 · 4 · 1 · 2 · 3": "Trong dãy 5 · 4 · 1 · 2 · 3, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 5 nhưng ở đó phải là 3."
  },
  "12-011": {
    "3 · 5 · 4 · 2 · 1": "Trong dãy 3 · 5 · 4 · 2 · 1, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 3 nhưng ở đó phải là 1.",
    "1 · 5 · 4 · 3 · 2": "Trong dãy 1 · 5 · 4 · 3 · 2, hai dãy khác nhau lần đầu ở vị trí 2. Em chọn 5 nhưng ở đó phải là 2.",
    "2 · 3 · 4 · 5 · 1": "Trong dãy 2 · 3 · 4 · 5 · 1, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 2 nhưng ở đó phải là 1."
  },
  "12-012": {
    "5 · 4 · 2 · 3 · 1": "Trong dãy 5 · 4 · 2 · 3 · 1, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 5 nhưng ở đó phải là 1.",
    "2 · 4 · 1 · 3 · 5": "Trong dãy 2 · 4 · 1 · 3 · 5, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 2 nhưng ở đó phải là 1.",
    "5 · 3 · 1 · 4 · 2": "Trong dãy 5 · 3 · 1 · 4 · 2, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 5 nhưng ở đó phải là 1."
  },
  "12-013": {
    "5 · 4 · 3 · 2 · 1": "Trong dãy 5 · 4 · 3 · 2 · 1, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 5 nhưng ở đó phải là 1.",
    "4 · 3 · 1 · 2 · 5": "Trong dãy 4 · 3 · 1 · 2 · 5, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 4 nhưng ở đó phải là 1.",
    "5 · 2 · 1 · 3 · 4": "Trong dãy 5 · 2 · 1 · 3 · 4, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 5 nhưng ở đó phải là 1."
  },
  "12-014": {
    "1 · 4 · 3 · 2 · 5": "Trong dãy 1 · 4 · 3 · 2 · 5, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 1 nhưng ở đó phải là 2.",
    "5 · 4 · 3 · 1 · 2": "Trong dãy 5 · 4 · 3 · 1 · 2, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 5 nhưng ở đó phải là 2.",
    "5 · 2 · 3 · 4 · 1": "Trong dãy 5 · 2 · 3 · 4 · 1, hai dãy khác nhau lần đầu ở vị trí 1. Em chọn 5 nhưng ở đó phải là 2."
  },
  "12-015": {
    "1": "Em chọn 1, cao hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "2": "Em chọn 2, cao hơn kết quả cần tìm 2 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 3 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh."
  },
  "12-016": {
    "1": "Em chọn 1, thấp hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 2 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh."
  },
  "12-017": {
    "0": "Em chọn 0, thấp hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "2": "Em chọn 2, cao hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 2 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh."
  },
  "12-018": {
    "6": "Em chọn 6, thấp hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "8": "Em chọn 8, cao hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "9": "Em chọn 9, cao hơn kết quả cần tìm 2 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh."
  },
  "12-019": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 2 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh."
  },
  "12-020": {
    "4": "Em chọn 4, thấp hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 1 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh.",
    "7": "Em chọn 7, cao hơn kết quả cần tìm 2 đơn vị. Em chỉ đếm khi hai phần tử thực sự đổi vị trí, không đếm mọi lần so sánh."
  },
  "13-009": {
    "1": "Em chọn 1, thấp hơn kết quả cần tìm 1 đơn vị.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 1 đơn vị.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "13-010": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 1 đơn vị.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 1 đơn vị.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "13-011": {
    "13": "Em chọn 13, thấp hơn kết quả cần tìm 1 đơn vị.",
    "15": "Em chọn 15, cao hơn kết quả cần tìm 1 đơn vị.",
    "16": "Em chọn 16, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "13-012": {
    "7": "Em chọn 7, thấp hơn kết quả cần tìm 1 đơn vị.",
    "9": "Em chọn 9, cao hơn kết quả cần tìm 1 đơn vị.",
    "10": "Em chọn 10, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "13-013": {
    "0": "Em chọn 0, thấp hơn kết quả cần tìm 1 đơn vị.",
    "2": "Em chọn 2, cao hơn kết quả cần tìm 1 đơn vị.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "13-014": {
    "6": "Em chọn 6, thấp hơn kết quả cần tìm 1 đơn vị.",
    "8": "Em chọn 8, cao hơn kết quả cần tìm 1 đơn vị.",
    "9": "Em chọn 9, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "13-021": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 1 lần.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 1 lần.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 2 lần."
  },
  "13-022": {
    "1": "Em chọn 1, cao hơn kết quả cần tìm 1 lần.",
    "2": "Em chọn 2, cao hơn kết quả cần tìm 2 lần.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 3 lần."
  },
  "13-023": {
    "2": "Em chọn 2, thấp hơn kết quả cần tìm 1 lần.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 1 lần.",
    "5": "Em chọn 5, cao hơn kết quả cần tìm 2 lần."
  },
  "13-027": {
    "11": "Em chọn 11, thấp hơn kết quả cần tìm 1 đơn vị.",
    "13": "Em chọn 13, cao hơn kết quả cần tìm 1 đơn vị.",
    "14": "Em chọn 14, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "13-028": {
    "1": "Em chọn 1, thấp hơn kết quả cần tìm 1 lần.",
    "3": "Em chọn 3, cao hơn kết quả cần tìm 1 lần.",
    "4": "Em chọn 4, cao hơn kết quả cần tìm 2 lần."
  },
  "13-029": {
    "11": "Em chọn 11, thấp hơn kết quả cần tìm 1 đơn vị.",
    "13": "Em chọn 13, cao hơn kết quả cần tìm 1 đơn vị.",
    "14": "Em chọn 14, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "14-025": {
    "11": "Em chọn 11, thấp hơn kết quả cần tìm 1 đơn vị.",
    "13": "Em chọn 13, cao hơn kết quả cần tìm 1 đơn vị.",
    "14": "Em chọn 14, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "14-026": {
    "119": "Em chọn 119, thấp hơn kết quả cần tìm 1 đơn vị.",
    "121": "Em chọn 121, cao hơn kết quả cần tìm 1 đơn vị.",
    "122": "Em chọn 122, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "14-027": {
    "17": "Em chọn 17, thấp hơn kết quả cần tìm 1 phút.",
    "19": "Em chọn 19, cao hơn kết quả cần tìm 1 phút.",
    "20": "Em chọn 20, cao hơn kết quả cần tìm 2 phút."
  },
  "14-028": {
    "11": "Em chọn 11, thấp hơn kết quả cần tìm 1 giây.",
    "13": "Em chọn 13, cao hơn kết quả cần tìm 1 giây.",
    "14": "Em chọn 14, cao hơn kết quả cần tìm 2 giây."
  },
  "14-029": {
    "349": "Em chọn 349, thấp hơn kết quả cần tìm 1 đơn vị.",
    "351": "Em chọn 351, cao hơn kết quả cần tìm 1 đơn vị.",
    "352": "Em chọn 352, cao hơn kết quả cần tìm 2 đơn vị."
  },
  "10-033": {
    "5": "5 là số nhập vào. Khối xuất ở cuối nhánh lại hiện chữ.",
    "Ôn thêm": "Muốn đến Ôn thêm phải đi nhánh Sai. Nhưng 5 bằng đúng mốc nên điều kiện vẫn đúng.",
    "Không hiển thị": "Dù x bằng mốc, điều kiện vẫn chọn được một nhánh để hiện kết quả."
  },
  "10-035": {
    "4": "Em chọn 4, thấp hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "6": "Em chọn 6, cao hơn kết quả cần tìm 1 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp.",
    "10": "Em chọn 10, cao hơn kết quả cần tìm 5 đơn vị. Em tách riêng giá trị S, giá trị i và số lần kiểm tra. Lần kiểm tra cuối không chạy thân lặp."
  }
};
function wrongHint(q,pick){return reasons[q.id]?.[q.opts[pick]]||''}
