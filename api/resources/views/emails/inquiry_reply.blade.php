<h2>Balasan Inquiry Project</h2>

<p>Halo {{ $inquiry->nama_pengirim }},</p>

<p>
    Terima kasih telah menghubungi kami terkait project
    <strong>{{ $inquiry->project->judul }}</strong>.
</p>

<p><strong>Pesan Anda:</strong></p>

<p>{{ $inquiry->pesan }}</p>

<hr>

<p><strong>Balasan:</strong></p>

<p>{{ $replyMessage }}</p>

<hr>

<p>Salam,<br>Tim InnoForge</p>
