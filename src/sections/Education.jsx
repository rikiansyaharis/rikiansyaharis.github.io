function Education() {
    return (
        <section id="education" className="py-24 bg-[var(--bg)] relative">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center max-w-3xl mx-auto mb-16 reveal">
                    <h2 className="section-title">
                        Education History
                    </h2>
                    <div className="w-20 h-1 mx-auto rounded-full bg-[var(--primary-color)] mt-3" />
                    <p className="text-base sm:text-lg text-[var(--text-muted)] mt-4">
                        Fondasi akademik formal yang memperkuat penguasaan ilmu komputer, pedagogi teknologi, dan rekayasa perangkat lunak.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <div className="glint-card reveal">
                        <div className="glint-card-accent-bar"></div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-[#0F766E]/15 text-[#0F766E] flex items-center justify-center shrink-0">
                                <i data-lucide="award" className="w-6 h-6"></i>
                            </div>
                            <div>
                                <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#0F766E]/15 text-[#0F766E] mb-1">
                                    Pendidikan Tinggi (S1)
                                </span>
                                <p className="text-xs text-[var(--text-muted)] font-medium">Tahun Kelulusan / Periode Studi</p>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-[var(--text)] mb-1">
                            Sarjana Pendidikan Teknologi Informasi / Ilmu Komputer (S.Kom)
                        </h3>
                        <p className="text-sm font-semibold text-[#0F766E] mb-3">
                            Universitas / Perguruan Tinggi Negeri Terkemuka
                        </p>

                        <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                            Fokus mendalam pada metodologi pembelajaran teknologi, rekayasa perangkat lunak, sistem basis data, kecerdasan buatan dasar, dan kurikulum digital.
                        </p>

                        <div className="p-3.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--card-border)] space-y-1">
                            <p className="text-xs font-bold text-[var(--text)]">Sorotan Akademik:</p>
                            <p className="text-xs text-[var(--text-muted)]">• Riset tugas akhir berfokus pada efektivitas media pembelajaran interaktif berbasis web.</p>
                            <p className="text-xs text-[var(--text-muted)]">• Aktif dalam himpunan mahasiswa teknologi informasi & kegiatan pengabdian masyarakat.</p>
                        </div>
                    </div>

                    <div className="glint-card reveal reveal-delay-1">
                        <div className="glint-card-accent-bar"></div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-[#0F766E]/15 text-[#0F766E] flex items-center justify-center shrink-0">
                                <i data-lucide="book-marked" className="w-6 h-6"></i>
                            </div>
                            <div>
                                <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#0F766E]/15 text-[#0F766E] mb-1">
                                    Pendidikan Menengah Kejuruan (SMK)
                                </span>
                                <p className="text-xs text-[var(--text-muted)] font-medium">Konsentrasi Rekayasa Perangkat Lunak</p>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-[var(--text)] mb-1">
                            Rekayasa Perangkat Lunak (Software Engineering)
                        </h3>
                        <p className="text-sm font-semibold text-[#0F766E] mb-3">
                            Sekolah Menengah Kejuruan Bidang Teknologi Informasi
                        </p>

                        <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                            Membangun fondasi logika pemrograman prosedural dan berorientasi objek, perancangan database relasional, serta perakitan perangkat keras dan jaringan komputer.
                        </p>

                        <div className="p-3.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--card-border)] space-y-1">
                            <p className="text-xs font-bold text-[var(--text)]">Sorotan Kejuruan:</p>
                            <p className="text-xs text-[var(--text-muted)]">• Praktik Kerja Lapangan (PKL) dalam pengembangan sistem informasi kantor.</p>
                            <p className="text-xs text-[var(--text-muted)]">• Penyelesaian uji kompetensi keahlian (UKK) pembuatan sistem web database terintegrasi.</p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default Education;