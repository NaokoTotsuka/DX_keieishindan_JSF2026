let myChart = null;

document.getElementById('dxForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const clientName = document.getElementById('clientName').value;
    const timestamp = new Date().toLocaleString();

    // データの収集
    const qValues = [
        parseInt(this.q1.value),
        parseInt(this.q2.value),
        parseInt(this.q3.value),
        parseInt(this.q4.value),
        parseInt(this.q5.value),
        parseInt(this.q6.value)
    ];
    const totalScore = qValues.reduce((a, b) => a + b, 0);

    // ローカルストレージに保存
    const record = { clientName, timestamp, q1: qValues[0], q2: qValues[1], q3: qValues[2], q4: qValues[3], q5: qValues[4], q6: qValues[5], total: totalScore };
    let history = JSON.parse(localStorage.getItem('dx_results') || '[]');
    history.push(record);
    localStorage.setItem('dx_results', JSON.stringify(history));

    // 結果表示の更新
    document.getElementById('resClientName').textContent = clientName;
    document.getElementById('resDate').textContent = timestamp;
    document.getElementById('scoreDisplay').textContent = `${totalScore} / 18点`;
    
    const levelDisplay = document.getElementById('levelDisplay');
    const adviceDisplay = document.getElementById('adviceDisplay');

    if (totalScore >= 15) {
        levelDisplay.textContent = "■ 成熟期（Advanced：15〜18点）";
        adviceDisplay.innerHTML = `
            <p style="margin-bottom: 20px;">組織全体でデジタル化が進み、DXが企業文化として定着している段階です。AIやデータ活用、システム整備も実務レベルで機能しており、継続的な業務改善が行われています。今後は「効率化」にとどまらず、AI・データを活用した高度な意思決定や新たな価値創出に取り組むことで、競争優位性をさらに高められるフェーズに入っています。</p>
            <div style="background: #f0f7ff; padding: 15px; border-radius: 8px; border-left: 5px solid #3498db;">
                <p style="font-weight: bold; color: #2980b9; margin-bottom: 10px;">【大塚商会のお勧めソリューション】</p>
                <ul style="list-style: none; padding: 0; line-height: 1.8;">
                    <li><strong>● AI活用：</strong>生成AI・AIエージェントを活用した「分析・レポート作成・業務判断の高度化」</li>
                    <li><strong>● データ活用：</strong>ERP／BI／AIを組み合わせた予測分析・戦略立案支援、データ利活用人材の高度化支援</li>
                    <li><strong>● システム整備：</strong>全社データ基盤の最適化・スケーラビリティ強化</li>
                    <li><strong>● セキュリティ：</strong>権限管理・ゼロトラスト等を含めた運用高度化と継続的改善</li>
                </ul>
                <p style="margin-top: 10px; font-weight: bold;">「次の成長ステージに向けたDXの高度化・進化」が検討テーマになります。</p>
            </div>`;
    } else if (totalScore >= 10) {
        levelDisplay.textContent = "■ 展開期（Intermediate：10〜14点）";
        adviceDisplay.innerHTML = `
            <p style="margin-bottom: 20px;">デジタル化の価値を認識し、業務の一部では成果が見え始めている段階です。部門単位でのIT活用やデータ活用が進みつつあり、今後は部門間連携や全社視点でのDX推進が成長のカギとなります。「点」での成功を「面」へ広げることで、業務効率化だけでなく経営判断の質向上が期待できます。</p>
            <div style="background: #f0fff4; padding: 15px; border-radius: 8px; border-left: 5px solid #2ecc71;">
                <p style="font-weight: bold; color: #27ae60; margin-bottom: 10px;">【大塚商会のお勧めソリューション】</p>
                <ul style="list-style: none; padding: 0; line-height: 1.8;">
                    <li><strong>● AI活用：</strong>書類作成・情報整理・問い合わせ対応など日常業務での生成AI活用</li>
                    <li><strong>● データ活用：</strong>データ収集・可視化（BI）から、経営判断に使えるテーマ設定支援、データ活用伴走支援・研修</li>
                    <li><strong>● システム整備：</strong>部門横断で使えるERP・業務システムの段階的導入</li>
                    <li><strong>● セキュリティ：</strong>ツール導入とセットでの基本的なセキュリティ対策・統合管理</li>
                </ul>
                <p style="margin-top: 10px; font-weight: bold;">「全社展開」「標準化」「人材育成」を意識したDX設計が有効です。</p>
            </div>`;
    } else {
        levelDisplay.textContent = "■ 導入期（Beginner：6〜9点）";
        adviceDisplay.innerHTML = `
            <p style="margin-bottom: 20px;">これからDXを本格的に進めていく初期段階です。紙や属人化した業務が多く残っている一方で、デジタル化による改善余地が大きいフェーズともいえます。まずは業務の見える化とデジタル化を進め、小さな成功体験を積み重ねることがDX推進の第一歩となります。</p>
            <div style="background: #fffaf0; padding: 15px; border-radius: 8px; border-left: 5px solid #ff8d82;">
                <p style="font-weight: bold; color: #d35400; margin-bottom: 10px;">【大塚商会のお勧めソリューション】</p>
                <ul style="list-style: none; padding: 0; line-height: 1.8;">
                    <li><strong>● AI活用：</strong>AI-OCRや生成AIによる文書のデジタル化・業務省力化</li>
                    <li><strong>● データ活用：</strong>まずはデータを「ためる」「見える化」するところからスタート</li>
                    <li><strong>● システム整備：</strong>複合機・クラウド・業務ツール導入によるペーパーレスと業務基盤整備</li>
                    <li><strong>● セキュリティ：</strong>データ保存の安全化、基本的なセキュリティ対策の設計</li>
                </ul>
                <p style="margin-top: 10px; font-weight: bold;">「無理なく始められるDXロードマップ作り」が重要になります。</p>
            </div>`;
    }

    // --- チャート描画ロジック：各点の色をスコアに連動させる ---
    const ctx = document.getElementById('radarChart').getContext('2d');
    
    // スコアに応じて個別の点の色を設定
    const pointColors = qValues.map(v => {
        if (v === 3) return '#3498db'; // 浸透（水色）
        if (v === 2) return '#2ecc71'; // 取り組み中（緑）
        return '#ff8d82';             // これから（ピンク）
    });

    // 円形グラデーション（中心から外へ：ピンク→緑→水色）
    const centerX = 200; // チャートの中心（目安）
    const centerY = 200;
    let bgGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 150);
    bgGradient.addColorStop(0.2, 'rgba(255, 141, 130, 0.4)'); // 中心はピンク
    bgGradient.addColorStop(0.6, 'rgba(46, 204, 113, 0.4)');  // 中間は緑
    bgGradient.addColorStop(1, 'rgba(52, 152, 219, 0.4)');    // 外側は水色

    if (myChart) myChart.destroy();
    myChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['紙→デジタル化', '業務の一部にITツールの導入', '部門横断的なITツールの導入', 'DX人材育成・組織体制', 'データ収集・利活用', 'DX戦略・文化の浸透'],
            datasets: [{
                data: qValues,
                fill: true,
                backgroundColor: bgGradient,
                borderColor: '#2c3e50', // 全体の枠線は引き締まった色に
                borderWidth: 2,
                pointBackgroundColor: pointColors, // 点の色を個別設定
                pointBorderColor: '#fff',
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            scales: {
                r: { 
                    min: 0, max: 3, 
                    ticks: { stepSize: 1, display: false }, 
                    grid: { color: '#ddd' },
                    angleLines: { color: '#eee' },
                    pointLabels: { font: { size: 10, weight: 'bold' }, color: '#2c3e50' }
                }
            },
            plugins: { legend: { display: false } }
        }
    });

    document.getElementById('inputFormArea').classList.add('hidden');
    document.getElementById('resultArea').classList.remove('hidden');
});

// CSVダウンロード
document.getElementById('downloadCsv').addEventListener('click', () => {
    const history = JSON.parse(localStorage.getItem('dx_results') || '[]');
    if (history.length === 0) { alert("データがありません"); return; }
    const headers = ["お客様名", "日時", "紙デジタル", "一部導入", "横断導入", "人材体制", "データ活用", "戦略浸透", "合計"];
    const csvContent = [headers.join(","), ...history.map(r => [`"${r.clientName}"`, r.timestamp, r.q1, r.q2, r.q3, r.q4, r.q5, r.q6, r.total].join(","))].join("\n");
    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `DX診断集計.csv`;
    link.click();
});