// Đoạn văn mẫu của từng buổi: dùng TOÀN BỘ từ/cụm của buổi đó, viết theo đúng phần của bài báo.
// Khóa 'tuần-thứ' (thứ 0 = T2). Từ của buổi đặt trong {ngoặc nhọn} để tô màu, cả bản Anh lẫn bản Việt.
// q: câu hỏi của khán giả (với các buổi hỏi đáp), đoạn văn là câu trả lời mẫu.
export const PARAS = {
  // Phần 1 · Mở đầu & vấn đề
  '1-0': {
    en: `{Good morning, everyone}. {My name is} [tên], and {I'm from} [trường/viện]. {It's a pleasure to be here}, and first I'd like to {thank the organisers} for inviting me. I {work on} multimodal sentiment analysis, and my main {research area} is robust models. {Today I'd like to talk about} what happens when some words or frames are missing. This is {joint work} with my {colleagues} at [trường/viện].`,
    vi: `{Chào buổi sáng mọi người}. {Tôi tên là} [tên], {tôi đến từ} [trường/viện]. {Rất vui được có mặt ở đây}, và trước hết tôi xin {cảm ơn ban tổ chức} đã mời tôi. Tôi {nghiên cứu về} phân tích cảm xúc đa phương thức, và {lĩnh vực nghiên cứu} chính của tôi là các mô hình bền vững. {Hôm nay tôi muốn nói về} điều xảy ra khi một số từ hoặc khung hình bị mất. Đây là {công trình chung} với các {đồng nghiệp} của tôi tại [trường/viện].`,
  },
  '1-1': {
    en: `{Have you ever} joined a {video call} with a bad connection? The {automatic subtitles} {miss} many words, and sometimes {half of} the sentence {is lost}. Now {imagine} a system that tries to {read your mood} during that call. You {turn away} from the camera for a second, and the system cannot see your face. How can it still understand your {mood}? This is the situation that my research is about.`,
    vi: `{Bạn đã bao giờ} tham gia một {cuộc gọi video} với đường truyền kém chưa? {Phụ đề tự động} {bỏ sót} nhiều từ, và đôi khi {một nửa} câu {bị mất}. Giờ {hãy tưởng tượng} một hệ thống cố {đoán tâm trạng của bạn} trong cuộc gọi đó. Bạn {quay mặt đi} khỏi camera một giây, và hệ thống không thấy mặt bạn. Làm sao nó vẫn hiểu được {tâm trạng} của bạn? Đó chính là tình huống mà nghiên cứu của tôi hướng tới.`,
  },
  '1-2': {
    en: `The {task} of {multimodal sentiment analysis}, or MSA, is to {predict} the {sentiment} of an {utterance}. Each {modality} gives different information. The {transcript} tells us what the speaker says, the {voice} tells us how they say it, and the {facial expression} shows how they feel. The model combines all three and outputs a score: {positive} or {negative}, and how strong.`,
    vi: `{Bài toán} {phân tích cảm xúc đa phương thức}, hay MSA, là {dự đoán} {cảm xúc} của một {phát ngôn}. Mỗi {phương thức} cho một loại thông tin khác nhau. {Bản chép lời} cho biết người nói nói gì, {giọng nói} cho biết họ nói thế nào, và {biểu cảm khuôn mặt} cho thấy họ cảm thấy ra sao. Mô hình kết hợp cả ba và đưa ra một điểm số: {tích cực} hay {tiêu cực}, và mạnh đến mức nào.`,
  },
  '1-3': {
    en: `Most MSA models {work well} on a {complete input}, where every word and every frame is present. But {in real use}, the input is often an {incomplete input}. {Speech recognition} can {drop words}, a face can be {occluded} by a hand, and an {audio frame} can be lost in a noisy room. Standard models do not {cope with} this {missing data} very well.`,
    vi: `Hầu hết mô hình MSA {hoạt động tốt} với {đầu vào đầy đủ}, khi mọi từ và mọi khung đều có. Nhưng {khi dùng thực tế}, đầu vào thường là {đầu vào không đầy đủ}. {Nhận dạng tiếng nói} có thể {làm rơi từ}, khuôn mặt có thể {bị che khuất} bởi bàn tay, và một {khung âm thanh} có thể mất trong phòng ồn. Các mô hình thông thường không {xử lý} tốt {dữ liệu bị thiếu} này.`,
  },
  '1-4': {
    en: `{It is important to} {solve} this problem, because MSA is used in many places: {opinion mining} from online videos, {customer service}, {dialogue systems} and {health-care assistants}. In all of them, inputs are sometimes incomplete. {There is a need for} models that stay {reliable} in these cases. So, how do {current methods} {deal with} missing words and frames?`,
    vi: `{Điều quan trọng là} {giải quyết} vấn đề này, vì MSA được dùng ở nhiều nơi: {khai phá ý kiến} từ video trực tuyến, {chăm sóc khách hàng}, {hệ thống hội thoại} và {trợ lý chăm sóc sức khỏe}. Ở tất cả các nơi đó, đầu vào đôi khi không đầy đủ. {Cần có} những mô hình vẫn {đáng tin cậy} trong các trường hợp này. Vậy {các phương pháp hiện nay} {xử lý} việc mất từ và mất khung như thế nào?`,
  },
  // Phần 2 · Nghiên cứu trước & khoảng trống
  '2-0': {
    en: `Many researchers have {proposed} methods for missing data. Early work {took} a {whole-modality} view and {built} models that work without one modality. Later studies {found} that single words and frames are lost more often, so most recent work has {focused} on the {token-level} setting. These papers have {shown} clear gains. However, each paper {chose} its own setup, and this has {led} to results that are hard to compare.`,
    vi: `Nhiều nhà nghiên cứu đã {đề xuất} phương pháp cho dữ liệu thiếu. Các nghiên cứu đầu {lấy} góc nhìn {mất trọn một phương thức} và {xây dựng} mô hình hoạt động khi thiếu một phương thức. Các nghiên cứu sau {nhận ra} rằng từng từ và từng khung bị mất thường xuyên hơn, nên phần lớn nghiên cứu gần đây {tập trung} vào trường hợp {mức token}. Các bài báo này đã {cho thấy} mức cải thiện rõ rệt. Tuy nhiên, mỗi bài {chọn} cách thiết lập riêng, và điều này {dẫn đến} kết quả khó so sánh.`,
  },
  '2-1': {
    en: `{In 2021}, TFR-Net {removed} {random tokens} from the input and {learned} to {reconstruct} them. In 2024, CorrKD used {knowledge distillation}: a {teacher} that sees the complete input {distilled} its knowledge into a {student} that sees the incomplete one. LNLN took another path and {corrected} the {dominant} language modality before fusion.`,
    vi: `{Năm 2021}, TFR-Net {xóa} {các token ngẫu nhiên} khỏi đầu vào và {học} cách {tái tạo} chúng. Năm 2024, CorrKD dùng {chưng cất tri thức}: một {mô hình thầy} nhìn thấy đầu vào đầy đủ {chưng cất} tri thức sang một {mô hình trò} nhìn thấy đầu vào thiếu. LNLN đi hướng khác và {hiệu chỉnh} phương thức ngôn ngữ {chi phối} trước khi hợp nhất.`,
  },
  '2-2': {
    en: `These methods {look different}, but they {share} {a common recipe} with two {ingredients}. First, they {train on} {partial views}: copies of the input with some tokens removed {at random}. This is a kind of {data augmentation}. Second, they add an {auxiliary objective}, {such as} distillation or reconstruction.`,
    vi: `Các phương pháp này {trông khác nhau}, nhưng {có chung} {một công thức chung} gồm hai {thành phần}. Thứ nhất, chúng {huấn luyện trên} {partial view}: các bản sao của đầu vào bị xóa {ngẫu nhiên} một số token. Đây là một dạng {tăng cường dữ liệu}. Thứ hai, chúng thêm một {hàm mục tiêu phụ}, {chẳng hạn như} chưng cất hoặc tái tạo.`,
  },
  '2-3': {
    en: `{Although} these methods report good results, the two ingredients have {always} {been introduced together}. Augmentation changes the data, {whereas} distillation changes the loss. {However}, {nobody has} {tested} them {separately}. So we have no clear {evidence} about which ingredient {actually} makes the model {robust}.`,
    vi: `{Mặc dù} các phương pháp này báo cáo kết quả tốt, hai thành phần {luôn} {được đưa vào cùng lúc}. Augmentation thay đổi dữ liệu, {trong khi} distillation thay đổi hàm mất mát. {Tuy nhiên}, {chưa ai} {kiểm tra riêng} từng thành phần. Vì vậy chúng ta không có {bằng chứng} rõ ràng về việc thành phần nào {thực sự} làm mô hình {bền vững}.`,
  },
  '2-4': {
    en: `{In addition}, the {headline number} in most papers is one {MAE} {averaged over} all {missing rates}, from 0.1 to 0.9. This single number can {hide} big differences between low and high rates, so it can be {misleading}. This leaves us with two {open questions}. {That brings me to} our {research question}.`,
    vi: `{Ngoài ra}, {con số chính} trong hầu hết bài báo là một {MAE} {lấy trung bình trên} mọi {tỉ lệ thiếu}, từ 0,1 đến 0,9. Con số duy nhất này có thể {che giấu} khác biệt lớn giữa tỉ lệ thấp và cao, nên nó có thể {gây hiểu lầm}. Điều này để lại hai {câu hỏi còn bỏ ngỏ}. {Điều đó đưa tôi đến} {câu hỏi nghiên cứu} của chúng tôi.`,
  },
  // Phần 3 · Câu hỏi nghiên cứu & đóng góp
  '3-0': {
    en: `{The key question} of our study is {simple}. Does the {robustness} {come from} {augmentation} or from {distillation}? {In other words}, {which one} {does the real work}? To {answer} it, we need to look at each ingredient on its own.`,
    vi: `{Câu hỏi then chốt} của nghiên cứu rất {đơn giản}. {Độ bền vững} {đến từ} {augmentation} hay từ {distillation}? {Nói cách khác}, {cái nào} {làm phần việc chính}? Để {trả lời}, chúng ta cần xem riêng từng thành phần.`,
  },
  '3-1': {
    en: `{Instead of} {proposing} {another method}, we run a {controlled study}. We {keep} one model {fixed}, with {identical} data and training. Then we {switch} each ingredient {on} or {off}, {one at a time}. This gives a {fair} comparison and lets us {separate} the effect of each ingredient.`,
    vi: `{Thay vì} {đề xuất} {thêm một phương pháp}, chúng tôi thực hiện một {nghiên cứu có kiểm soát}. Chúng tôi {giữ} một mô hình {cố định}, với dữ liệu và cách huấn luyện {giống hệt}. Sau đó chúng tôi {bật} hoặc {tắt} từng thành phần, {từng cái một}. Điều này cho một phép so sánh {công bằng} và giúp {tách riêng} tác dụng của từng thành phần.`,
  },
  '3-2': {
    en: `Our {contributions} are {threefold}. {First}, a {two-by-two} {factorial study} of augmentation and distillation. {Second}, a {diagnosis} of the averaged MAE. {Third}, an {analysis} of which modality {causes} the {degradation}. From these, we also give advice on {reporting}.`,
    vi: `{Đóng góp} của chúng tôi {gồm ba phần}. {Thứ nhất}, một {nghiên cứu nhân tố} {2×2} về augmentation và distillation. {Thứ hai}, {phân tích nguyên nhân} của MAE trung bình. {Thứ ba}, {phân tích} phương thức nào {gây ra} {sự suy giảm}. Từ đó, chúng tôi cũng đưa ra lời khuyên về {cách báo cáo}.`,
  },
  '3-3': {
    en: `Let me give you {the big picture} first. {Surprisingly}, {the main finding} is very {clear}. {In a nutshell}, augmentation {does the work}, and distillation {adds very little}. {I'll show you} every {number} {in a few minutes}.`,
    vi: `Tôi xin đưa ra {bức tranh tổng thể} trước. {Điều đáng ngạc nhiên là} {phát hiện chính} rất {rõ ràng}. {Tóm gọn lại}, augmentation {làm phần chính}, còn distillation {thêm rất ít}. {Tôi sẽ cho các bạn xem} từng {con số} {trong vài phút nữa}.`,
  },
  '3-4': {
    en: `Here is the {outline}. {My talk has three more parts}. First, {I'll explain} the {study design}; {then}, I'll present the {results}; and {finally}, I'll give four {recommendations}. Each {part} takes about three minutes. {Let's start with} the design.`,
    vi: `Đây là {dàn ý}. {Bài nói của tôi còn ba phần}. Đầu tiên, {tôi sẽ giải thích} {thiết kế nghiên cứu}; {sau đó}, tôi trình bày {kết quả}; và {cuối cùng}, tôi đưa ra bốn {khuyến nghị}. Mỗi {phần} mất khoảng ba phút. {Hãy bắt đầu với} thiết kế.`,
  },
  // Phần 4 · Thiết kế 2×2 & mô hình
  '4-0': {
    en: `Let me define a few {terms}. A partial view {is defined as} an input {in which} some tokens {are removed}. The missing rate is the {probability} that a {position} is removed. The word {teacher} {refers to} the model when it sees the complete input. Finally, a {constant predictor} always outputs the mean {label}.`,
    vi: `Tôi xin định nghĩa vài {thuật ngữ}. Partial view {được định nghĩa là} một đầu vào {trong đó} một số token {bị xóa}. Tỉ lệ thiếu là {xác suất} một {vị trí} bị xóa. Từ {"thầy"} {dùng để chỉ} mô hình khi nó thấy đầu vào đầy đủ. Cuối cùng, {bộ dự đoán hằng số} luôn trả về {nhãn} trung bình.`,
  },
  '4-1': {
    en: `Our {design} has two {switches}, {which gives} {four variants}. The {baseline} is trained on the {whole input} only. Then we {add} partial views, distillation, or {both}. Each {cell} of the two-by-two table is one {variant}.`,
    vi: `{Thiết kế} của chúng tôi có hai {công tắc}, {điều này cho ra} {bốn biến thể}. {Mô hình cơ sở} chỉ được huấn luyện trên {đầu vào nguyên vẹn}. Sau đó chúng tôi {thêm} partial view, distillation, hoặc {cả hai}. Mỗi {ô} của bảng 2×2 là một {biến thể}.`,
  },
  '4-2': {
    en: `All variants use one model {based on} {BERT} and a {cross-modal transformer}. Text is the {anchor modality}, and BERT is {fine-tuned} on our data. Audio and vision {are encoded with} small {one-layer} transformer {encoders}. On top, a {regression head} predicts a {score} from minus three to plus three.`,
    vi: `Mọi biến thể dùng một mô hình {dựa trên} {BERT} và một {transformer liên phương thức}. Văn bản là {phương thức neo}, và BERT {được tinh chỉnh} trên dữ liệu của chúng tôi. Âm thanh và hình ảnh {được mã hóa bằng} các {bộ mã hóa} transformer nhỏ {một lớp}. Ở trên cùng, một {đầu hồi quy} dự đoán {điểm số} từ âm ba đến dương ba.`,
  },
  '4-3': {
    en: `{With} partial views {on}, every {training sample} also {appears} with {its own} random missing rate. {With} distillation {on}, the complete view {acts as} a teacher and {guides} the partial view. The student tries to {match} the teacher's {prediction}. A {stop-gradient} protects the teacher, and each term is weighted by the teacher's {confidence}.`,
    vi: `{Khi bật} partial view, mỗi {mẫu huấn luyện} còn {xuất hiện} với tỉ lệ thiếu ngẫu nhiên {riêng của nó}. {Khi bật} distillation, đầu vào đầy đủ {đóng vai trò} thầy và {hướng dẫn} partial view. Trò cố {khớp với} {dự đoán} của thầy. Phép {chặn gradient} bảo vệ thầy, và mỗi thành phần được đánh trọng số theo {độ tin cậy} của thầy.`,
  },
  '4-4': {
    en: `{As shown in this figure}, the complete input is {on the left} and its partial view is {on the right}. The teacher is {at the top}. The data, the {schedule} and the {selection rule} {stay identical} for all variants. So any {difference} comes from the switches {alone}. {Next, let me} show how we {tested} them.`,
    vi: `{Như trong hình này}, đầu vào đầy đủ ở {bên trái} và partial view ở {bên phải}. Mô hình thầy ở {phía trên}. Dữ liệu, {lịch huấn luyện} và {quy tắc chọn} {giữ giống hệt} cho mọi biến thể. Vì vậy mọi {khác biệt} {chỉ} đến từ các công tắc. {Tiếp theo, tôi xin} trình bày cách chúng tôi {kiểm tra} chúng.`,
  },
  // Phần 5 · Thiết lập thí nghiệm
  '5-0': {
    en: `The experiments {were conducted on} two {standard datasets}: {CMU-MOSI}, with {about 2,200} {utterances}, and {CMU-MOSEI}, with {about 23,000}. Each utterance {is labelled with} a {sentiment score} {from minus three to plus three}. We keep the standard {splits} for training, development and testing.`,
    vi: `Các thí nghiệm {được tiến hành trên} hai {bộ dữ liệu chuẩn}: {CMU-MOSI}, với {khoảng 2.200} {phát ngôn}, và {CMU-MOSEI}, với {khoảng 23.000}. Mỗi phát ngôn {được gán nhãn bằng} một {điểm cảm xúc} {từ âm ba đến dương ba}. Chúng tôi giữ cách chia {tập} chuẩn cho huấn luyện, phát triển và kiểm tra.`,
  },
  '5-1': {
    en: `{To simulate} missing data, we {follow prior work}. Each word or frame is removed {independently} {with probability r}. A removed word {is replaced by} the {[UNK] token}, and a removed frame {is set to zero}. The {padding mask} stays {unchanged}, so the model is not told where the {corruption} is.`,
    vi: `{Để mô phỏng} dữ liệu thiếu, chúng tôi {theo các nghiên cứu trước}. Mỗi từ hoặc khung bị xóa {một cách độc lập} {với xác suất r}. Từ bị xóa {được thay bằng} {token [UNK]}, và khung bị xóa {được đặt bằng không}. {Mặt nạ đệm} giữ {không đổi}, nên mô hình không được biết {chỗ bị làm hỏng} ở đâu.`,
  },
  '5-2': {
    en: `Each variant {was trained with} three {seeds} on one {GPU}. We used the AdamW {optimiser} with a {learning rate} of ten to the minus four, for up to 100 {epochs} on MOSI. The {hyperparameters} were set once, and no variant {was tuned} {separately}. This keeps the {comparison} fair.`,
    vi: `Mỗi biến thể {được huấn luyện với} ba {seed} trên một {GPU}. Chúng tôi dùng {bộ tối ưu} AdamW với {tốc độ học} 10 mũ −4, tối đa 100 {epoch} trên MOSI. Các {siêu tham số} được đặt một lần, và không biến thể nào {được tinh chỉnh} {riêng}. Điều này giữ cho {phép so sánh} công bằng.`,
  },
  '5-3': {
    en: `For each run, one {checkpoint} {is selected} on the {development set}. The {rule} picks the epoch with the lowest {weighted} MAE, and it {never sees} token-level corruption. {This way}, we {avoid} a rule that could {favour} one variant. We {select} every checkpoint in exactly the same way.`,
    vi: `Với mỗi lần chạy, một {checkpoint} {được chọn} trên {tập dev}. {Quy tắc} chọn epoch có MAE {trọng số} thấp nhất, và nó {không bao giờ thấy} việc làm hỏng mức token. {Nhờ vậy}, chúng tôi {tránh} một quy tắc có thể {thiên vị} một biến thể. Chúng tôi {chọn} mọi checkpoint theo đúng cùng một cách.`,
  },
  '5-4': {
    en: `We {evaluate} every model at {nine missing rates}, from 0.1 to 0.9, and {report} MAE and {correlation}. We group the rates into a {low band} and a {high band}. {As a reference}, we add a {constant predictor}, which always {outputs} the training {label mean}. {Now let's look at} the results.`,
    vi: `Chúng tôi {đánh giá} mọi mô hình ở {chín tỉ lệ thiếu}, từ 0,1 đến 0,9, và {báo cáo} MAE và {tương quan}. Chúng tôi gộp các tỉ lệ thành {dải thấp} và {dải cao}. {Để tham chiếu}, chúng tôi thêm {bộ dự đoán hằng số}, luôn {trả về} {trung bình nhãn} của tập huấn luyện. {Bây giờ hãy xem} kết quả.`,
  },
  // Phần 6 · Kết quả chính
  '6-0': {
    en: `First, {on complete inputs}, our model {reaches} a {test MAE} of {zero point five two seven} on MOSEI. MMIM, a strong {BERT-based} model, has {published} {zero point five two six}. So our model {is comparable to} the best models, and our {starting point} is {competitive}.`,
    vi: `Đầu tiên, {với đầu vào đầy đủ}, mô hình {đạt} {MAE test} {0,527} trên MOSEI. MMIM, một mô hình mạnh {dựa trên BERT}, đã {công bố} {0,526}. Vậy mô hình của chúng tôi {tương đương với} các mô hình tốt nhất, và {điểm xuất phát} {đủ mạnh}.`,
  },
  '6-1': {
    en: `{This table compares} the four variants with missing data {in all modalities}. Each {row} is one variant, and the {columns} {show} the low band, the high band and the {average over rates}. Each value is the {mean} {over three seeds}. For MAE, {the lower, the better}, and the best values are {in bold}.`,
    vi: `{Bảng này so sánh} bốn biến thể khi thiếu dữ liệu {ở mọi phương thức}. Mỗi {hàng} là một biến thể, các {cột} {cho thấy} dải thấp, dải cao và {trung bình theo tỉ lệ}. Mỗi giá trị là {giá trị trung bình} {qua ba seed}. Với MAE, {càng thấp càng tốt}, và các giá trị tốt nhất được {in đậm}.`,
  },
  '6-2': {
    en: `{As we can see}, the variants with partial views have a {clearly lower} MAE. On MOSEI, partial views {lower} the averaged MAE {by} {six to seven percent}, with {p below zero point zero one}. The {effect} is {significant} {in every band} and {on both splits}. And it comes {at no cost} on complete inputs.`,
    vi: `{Như ta thấy}, các biến thể có partial view có MAE {thấp hơn rõ rệt}. Trên MOSEI, partial view {giảm} MAE trung bình {6–7%}, với {p nhỏ hơn 0,01}. {Tác dụng} {có ý nghĩa thống kê} {ở mọi dải} và {trên cả hai tập}. Và nó {không phải trả giá} với đầu vào đầy đủ.`,
  },
  '6-3': {
    en: `Distillation, {on the other hand}, gives {a gain of} {only} {zero point zero zero three}. That is {sixteen to eighteen} {times smaller} than the gain from partial views. The {interaction} shows that it helps only {on top of} partial views. The gain is {small but consistent}, so the {full recipe} is just slightly better.`,
    vi: `{Mặt khác}, distillation {chỉ} cho {mức cải thiện} {0,003}. Tức là {nhỏ hơn} {16 đến 18} {lần} so với partial view. {Tương tác} cho thấy nó chỉ giúp {khi đã có} partial view. Mức cải thiện {nhỏ nhưng nhất quán}, nên {công thức đầy đủ} chỉ tốt hơn một chút.`,
  },
  '6-4': {
    en: `{I'd like to draw your attention to} {one more detail}. {Notice that} {without} partial views, distillation {even} makes the MAE {slightly worse}. {So} the {key result} is clear: partial views {provide} the robustness. But one dataset {told a different story}.`,
    vi: `{Tôi muốn các bạn chú ý đến} {thêm một chi tiết}. {Hãy để ý rằng} {khi không có} partial view, distillation {thậm chí} làm MAE {tệ hơn một chút}. {Vì vậy} {kết quả then chốt} rất rõ: partial view {mang lại} độ bền vững. Nhưng một bộ dữ liệu lại {cho thấy câu chuyện khác}.`,
  },
  // Phần 7 · Phân tích sâu
  '7-0': {
    en: `On MOSI, the picture is different. On the {development set}, partial views give a {gain} of {about zero point one}. But on the {test set}, this gain {almost} {vanishes}. {As the missing rate increases}, every {curve} {rises} {smoothly} for MAE and {falls} for correlation, and the four curves come very close together.`,
    vi: `Trên MOSI, bức tranh khác hẳn. Trên {tập dev}, partial view cho {mức cải thiện} {khoảng 0,1}. Nhưng trên {tập test}, mức này {gần như} {biến mất}. {Khi tỉ lệ thiếu tăng}, mọi {đường cong} đều {tăng} {đều} với MAE và {giảm} với tương quan, và bốn đường đến rất gần nhau.`,
  },
  '7-1': {
    en: `{The reason is} a {label shift}. The test {label mean} is {minus zero point three two}, {while} the dev mean is {plus zero point three one}. {At high missing rates}, the models {collapse towards} a {near-constant output}. So the ranking changes {because of} the label mean, not because of robustness.`,
    vi: `{Lý do là} {lệch nhãn}. {Trung bình nhãn} tập test là {−0,32}, {trong khi} tập dev là {+0,31}. {Ở tỉ lệ thiếu cao}, các mô hình {co về phía} một {đầu ra gần như hằng số}. Vậy thứ hạng thay đổi {vì} trung bình nhãn, không phải vì độ bền vững.`,
  },
  '7-2': {
    en: `To check this, we {decompose} the {error} into three parts: a {bias term}, a {scale term} and a correlation term. The decomposition is {exact}. At a rate of 0.9, the bias term {explains} the {ranking reversal}. {This shows that} one averaged number can {hide} {what really happens}.`,
    vi: `Để kiểm tra, chúng tôi {phân rã} {sai số} thành ba phần: {thành phần độ lệch}, {thành phần tỉ lệ} và thành phần tương quan. Phép phân rã là {chính xác}. Ở tỉ lệ 0,9, thành phần độ lệch {giải thích} việc {đảo thứ hạng}. {Điều này cho thấy} một con số trung bình có thể {che giấu} {điều thực sự xảy ra}.`,
  },
  '7-3': {
    en: `Next, we {corrupted} {one modality at a time}. Corrupted {text} {explains almost all of} the {degradation}, while {audio} and {vision} {leave} the correlation {unchanged}. The models {rely on} text, so text {drives} the problem and {dominates} the results.`,
    vi: `Tiếp theo, chúng tôi {làm hỏng} {từng phương thức một}. {Văn bản} bị làm hỏng {giải thích gần như toàn bộ} {sự suy giảm}, trong khi {âm thanh} và {hình ảnh} {giữ} tương quan {không đổi}. Các mô hình {dựa vào} văn bản, nên văn bản {gây ra} vấn đề và {chi phối} kết quả.`,
  },
  '7-4': {
    en: `Why does distillation help so little? {A plausible reason} is that every partial view is {already} trained with the {true label}. The teacher {seems to} {add little beyond} the label. Distillation {may} {matter more} when labels are {scarce} or {noisy}. So what should {future studies} do?`,
    vi: `Vì sao distillation giúp ít như vậy? {Một lý do hợp lý} là mỗi partial view {đã} được huấn luyện với {nhãn thật}. Mô hình thầy {có vẻ} {thêm ít ngoài} nhãn. Distillation {có thể} {quan trọng hơn} khi nhãn {khan hiếm} hoặc {nhiễu}. Vậy {các nghiên cứu sau này} nên làm gì?`,
  },
  // Phần 8 · Khuyến nghị, hạn chế, kết luận
  '8-0': {
    en: `{Based on} these {findings}, we have four {recommendations} for researchers and {practitioners}. First, {always include} an {augmentation-only baseline}. Second, {report} results {per band}, {together with} the constant predictor. In short, {we recommend that} every new method shows what it adds beyond partial views.`,
    vi: `{Dựa trên} các {phát hiện} này, chúng tôi có bốn {khuyến nghị} cho nhà nghiên cứu và {người làm thực tế}. Thứ nhất, {luôn đưa vào} một {mô hình cơ sở chỉ dùng augmentation}. Thứ hai, {báo cáo} kết quả {theo từng dải}, {cùng với} bộ dự đoán hằng số. Nói ngắn gọn, {chúng tôi khuyến nghị rằng} mọi phương pháp mới cần cho thấy nó thêm được gì ngoài partial view.`,
  },
  '8-1': {
    en: `{Third}, {check} {both} the dev {and} the test set. {If} you check only one, you {may} {draw the wrong conclusion}. The averaged MAE is safe only {as long as} the splits have similar label means, so do not trust it {unless} you check this. {Fourth}, {separate} each {corruption source}, {because} text dominates.`,
    vi: `{Thứ ba}, {kiểm tra} {cả} tập dev {và} tập test. {Nếu} chỉ kiểm tra một tập, bạn {có thể} {rút ra kết luận sai}. MAE trung bình chỉ an toàn {miễn là} các tập có trung bình nhãn tương tự, nên đừng tin nó {trừ khi} bạn đã kiểm tra điều này. {Thứ tư}, {tách riêng} từng {nguồn làm hỏng}, {vì} văn bản chi phối.`,
  },
  '8-2': {
    en: `Our study has some {limitations}. {One limitation is} that we {cover} only one {architecture} and one {distillation design}; other designs may {behave differently}. Three seeds give {limited power}. We did not {re-implement} other methods, and we did not test {ASR errors} or {unaligned inputs}.`,
    vi: `Nghiên cứu của chúng tôi có một số {hạn chế}. {Một hạn chế là} chúng tôi chỉ {bao quát} một {kiến trúc} và một {thiết kế distillation}; các thiết kế khác có thể {hoạt động khác đi}. Ba seed cho {độ mạnh thống kê hạn chế}. Chúng tôi không {cài đặt lại} các phương pháp khác, và chưa thử {lỗi nhận dạng tiếng nói} hay {đầu vào không căn chỉnh}.`,
  },
  '8-3': {
    en: `{In future work, we plan to} {extend} the study to other {objectives}, {noisy inputs} and {scarce labels}. {To sum up}, partial-view augmentation {provides} the robustness, and distillation {helps only on top of} it, and {only a little}. The {take-home message} is: start with partial views.`,
    vi: `{Sắp tới, chúng tôi dự định} {mở rộng} nghiên cứu sang các {hàm mục tiêu} khác, {đầu vào nhiễu} và {nhãn khan hiếm}. {Tóm lại}, augmentation bằng partial view {mang lại} độ bền vững, còn distillation {chỉ giúp khi đã có} nó, và {chỉ một chút}. {Thông điệp mang về} là: hãy bắt đầu với partial view.`,
  },
  '8-4': {
    en: `{That's all from me}. I'd like to {acknowledge} the {funding} from [quỹ tài trợ]. Our {code} {is available at} the {link} on this slide. {Thank you} very much {for your attention}. {I'd be happy to take any questions}, and you can also {contact} me {after the session}.`,
    vi: `{Phần của tôi đến đây là hết}. Tôi xin {ghi nhận} {nguồn tài trợ} từ [quỹ tài trợ]. {Mã nguồn} của chúng tôi {có tại} {đường dẫn} trên slide này. {Cảm ơn} các bạn rất nhiều {đã lắng nghe}. {Tôi sẵn lòng trả lời câu hỏi}, và các bạn cũng có thể {liên hệ} tôi {sau phiên}.`,
  },
  // Hỏi đáp: đoạn văn = câu trả lời mẫu
  '10-5': {
    q: `Why didn't you propose a new method? = Vì sao bạn không đề xuất phương pháp mới?`,
    en: `{Good question}. {The short answer is}: we wanted to {understand} the existing methods {first}. {The main reason is} that a controlled study gives {a clearer answer} than a new method. {We focused on} the token-level setting, because most recent methods {target} it. Whether the result changes {depends on} the dataset, {as I showed} for MOSI. {Does that answer your question?}`,
    vi: `{Câu hỏi hay}. {Trả lời ngắn gọn là}: chúng tôi muốn {hiểu} các phương pháp hiện có {trước}. {Lý do chính là} nghiên cứu có kiểm soát cho {câu trả lời rõ hơn} so với một phương pháp mới. {Chúng tôi tập trung vào} trường hợp mức token, vì hầu hết phương pháp gần đây {nhắm tới} nó. Kết quả có thay đổi hay không còn {tùy vào} bộ dữ liệu, {như tôi đã trình bày} với MOSI. {Như vậy đã trả lời câu hỏi của bạn chưa?}`,
  },
  '11-5': {
    q: `Why only three seeds, and is the result sensitive to the loss weights? = Vì sao chỉ ba seed, và kết quả có nhạy với trọng số hàm mất mát không?`,
    en: `{We chose} three seeds {because} of our {computational budget}; {the trade-off is} between statistical power and {training cost}. The loss weights were set in preliminary runs and {never tuned separately}. {We also trained} one run without the token term, and {the change was only} 0.002. So the result is {robust to} these weights, not {sensitive to} them. And we use a BERT-based model because {this family} leads on these datasets.`,
    vi: `{Chúng tôi chọn} ba seed {vì} {giới hạn tài nguyên tính toán}; {sự đánh đổi là} giữa độ mạnh thống kê và {chi phí huấn luyện}. Các trọng số được đặt trong lần chạy thử và {không bao giờ tinh chỉnh riêng}. {Chúng tôi cũng đã huấn luyện} một lần không có thành phần token, và {thay đổi chỉ là} 0,002. Vậy kết quả {bền vững trước} các trọng số này, không {nhạy với} chúng. Và chúng tôi dùng mô hình dựa trên BERT vì {họ mô hình này} đang dẫn đầu trên các bộ dữ liệu này.`,
  },
  '12-1': {
    q: `(Câu hỏi nói nhanh, khó nghe, về distillation và nhãn nhiễu) = (A fast, unclear question about distillation and noisy labels)`,
    en: `{Thank you for the question}. {Sorry, I didn't catch} the last part. {Could you repeat that, please?} … OK, let me {rephrase} it to {make sure} I understand. {If I understand correctly, you're asking whether} distillation helps with noisy labels. Just to {clarify}: {do you mean} noisy sentiment labels {or} noisy inputs? … {That's an interesting question}, and it is close to our future work. If you have a {follow-up question}, please ask.`,
    vi: `{Cảm ơn câu hỏi của bạn}. {Xin lỗi, tôi chưa nghe rõ} phần cuối. {Bạn có thể nhắc lại được không?} … Vâng, để tôi {diễn đạt lại} cho {chắc} là tôi hiểu đúng. {Nếu tôi hiểu đúng, bạn đang hỏi liệu} distillation có giúp khi nhãn nhiễu không. Để {làm rõ}: {ý bạn là} nhãn cảm xúc bị nhiễu {hay} đầu vào bị nhiễu? … {Đó là một câu hỏi thú vị}, và nó gần với hướng nghiên cứu tiếp theo của chúng tôi. Nếu bạn có {câu hỏi tiếp theo}, xin cứ hỏi.`,
  },
  '12-2': {
    q: `Does distillation make the model more robust? = Distillation có làm mô hình bền vững hơn không?`,
    en: `{No, not really}. Distillation {alone} does not help. {The reason is that} the partial views are already trained with the label. {To give you a number}, without partial views it raises the averaged MAE by 0.003, {as shown in Table 5}. {For instance}, on MOSEI this difference is significant. {That depends on} the labels, though: with noisy labels, the answer might be "{yes, it does}". {In short}, use partial views {first}, and add distillation only if you need {a little more}.`,
    vi: `{Không hẳn}. Chỉ {riêng} distillation thì không giúp. {Lý do là} các partial view đã được huấn luyện với nhãn. {Để đưa ra một con số}, khi không có partial view nó làm tăng MAE trung bình 0,003, {như trong Bảng 5}. {Chẳng hạn}, trên MOSEI chênh lệch này có ý nghĩa thống kê. Tuy vậy, {điều đó còn tùy vào} nhãn: với nhãn nhiễu, câu trả lời có thể là "{có}". {Tóm lại}, dùng partial view {trước tiên}, và chỉ thêm distillation nếu cần {thêm chút nữa}.`,
  },
  '12-3': {
    q: `Would your results hold with real ASR errors? = Kết quả có còn đúng với lỗi ASR thật không?`,
    en: `That's a {good point}. {Let me think about that for a second}. Real ASR errors are {beyond the scope of this study}, and {I haven't looked into that yet}. {I'm not sure, but my guess is} that text would still {dominate}. {Off the top of my head}, I can't give you a number; I would need to {check the numbers}. {That's a great idea for future work}, and {I'd be happy to discuss it after the session}.`,
    vi: `Đó là một {ý hay}. {Để tôi nghĩ một chút}. Lỗi ASR thật {nằm ngoài phạm vi nghiên cứu này}, và {tôi chưa tìm hiểu điều đó}. {Tôi không chắc, nhưng tôi đoán} văn bản vẫn {chi phối}. {Ngay lúc này} tôi chưa đưa ra được con số; tôi cần {kiểm tra lại số liệu}. {Đó là ý tưởng hay cho nghiên cứu tiếp theo}, và {tôi rất sẵn lòng trao đổi sau phiên}.`,
  },
  '12-4': {
    q: `Three seeds and one distillation design: isn't that too little to conclude? = Ba seed và một thiết kế distillation: như vậy có quá ít để kết luận không?`,
    en: `{I see your point}, and {that's a fair concern}. {You're right that} three seeds is {not much}, {but} the effects are {very consistent}, and the MOSEI result {holds on both splits}. {We addressed} the fairness issue {by} using the same selection rule for every variant. {To be fair}, {other designs} of distillation may behave differently. {I agree that this is a limitation}, and we plan to test more objectives.`,
    vi: `{Tôi hiểu ý bạn}, và {đó là băn khoăn hợp lý}. {Bạn đúng ở chỗ} ba seed là {không nhiều}, {nhưng} các tác dụng {rất nhất quán}, và kết quả MOSEI {đúng trên cả hai tập}. {Chúng tôi đã xử lý} vấn đề công bằng {bằng cách} dùng cùng quy tắc chọn cho mọi biến thể. {Công bằng mà nói}, {các thiết kế} distillation {khác} có thể hoạt động khác. {Tôi đồng ý đây là một hạn chế}, và chúng tôi dự định thử thêm các hàm mục tiêu.`,
  },
  '13-3': {
    q: `Are your results statistically reliable, and how do you compare with LNLN? = Kết quả có đáng tin về thống kê không, và so với LNLN thế nào?`,
    en: `Three seeds give {low power}, so we also look at {consistency}. On MOSEI, every effect has a {consistent sign} {across seeds}. {In some cases}, the difference is small, but it always goes in {the same direction}. We did not {compare directly} with LNLN, because {the protocols differ}. And our model mainly {fails} when {most of the text} is missing.`,
    vi: `Ba seed cho {độ mạnh thấp}, nên chúng tôi cũng xem {tính nhất quán}. Trên MOSEI, mọi tác dụng có {dấu nhất quán} {qua các seed}. {Trong một số trường hợp}, chênh lệch nhỏ, nhưng luôn {cùng chiều}. Chúng tôi không {so sánh trực tiếp} với LNLN, vì {các quy trình khác nhau}. Và mô hình chủ yếu {thất bại} khi {phần lớn văn bản} bị mất.`,
  },
  '14-3': {
    q: `(Tình huống: đang nói thì quên ý, có người hỏi chen ngang) = (Situation: you forget a point and someone interrupts)`,
    en: `So, the bias term… {Let me just check my notes}. … {Sorry, let me go back one slide}. {As you can see on this slide}, the test label mean is negative. {Let me put it another way}: {to put it simply}, the models guess the wrong average. (Someone asks about a detail.) {Let me come back to that later}. Now, {where was I? Ah yes}, the corruption sources.`,
    vi: `Vậy, thành phần độ lệch… {Để tôi xem lại ghi chú một chút}. … {Xin lỗi, cho tôi quay lại một slide}. {Như các bạn thấy trên slide này}, trung bình nhãn của tập test là số âm. {Để tôi nói theo cách khác}: {nói đơn giản thì}, các mô hình đoán sai giá trị trung bình. (Có người hỏi về một chi tiết.) {Tôi xin quay lại điểm đó sau}. Giờ thì, {tôi đang nói đến đâu nhỉ? À}, các nguồn làm hỏng.`,
  },
};
