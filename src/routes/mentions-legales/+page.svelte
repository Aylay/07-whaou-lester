<script lang="ts">
	import { resolve } from '$app/paths';
	import Arrow from '$lib/assets/Arrow.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Header from '$lib/components/Header.svelte';
</script>

<Header />

<section class="bigContainer pt-3 pb-18">
	<p class="flex">
		<a href={resolve('/')} class="flex items-center gap-4 text-p" title="Retour au jeu">
			<Arrow newClass="w-5 h-auto" fill="#FECC00" />
			<span class="text-p">Retour au jeu </span>
		</a>
	</p>

	<div class="mt-12">
		<h1 class="text-stroke-outside-4 font-sirenia text-h4m text-brown lg:text-h4">
			Mentions légales
		</h1>
		<div class="flex flex-col gap-12 pt-12">
			<div>
				<h2 class="pb-3 font-coffee text-h7m tracking-[1px] text-yellow uppercase lg:text-h7">
					Informations légales
				</h2>
				<p class="text-p">
					Whaou! – Goûters Magiques<br />
					Lieu-dit Kerichelard – ZA de Kerama, CS 70116 Plumelin, France<br />
					Email :
					<a
						href="mailto:gm@gouters-magiques.com"
						class="text-yellow underline transition-colors hover:text-white"
						>gm@gouters-magiques.com</a
					><br /><br />
					SAS au capital de 1 760 380 €<br />
					SIRET : 49918578300028<br />
					RCS : Lorient 499 185 783
				</p>
			</div>
			<div>
				<h2 class="pb-3 font-coffee text-h7m tracking-[1px] text-yellow uppercase lg:text-h7">
					Création du site
				</h2>
				<p class="text-p">
					Le site internet a été créé par <a
						href="https://beavers-agency.fr/"
						title="Beavers, l'agence digitale des castors"
						class="text-yellow underline transition-colors hover:text-white"
						target="_blank">Beavers</a
					>.
				</p>
			</div>
			<div>
				<h2 class="pb-3 font-coffee text-h7m tracking-[1px] text-yellow uppercase lg:text-h7">
					Directeur de la publication et webmaster
				</h2>
				<p class="text-p">Jean-Luc Dénécé - Personne physique</p>
			</div>
			<div>
				<h2 class="pb-3 font-coffee text-h7m tracking-[1px] text-yellow uppercase lg:text-h7">
					Hébergement
				</h2>
				<p class="text-p">
					Vercel Inc.<br />
					340 S Lemon Ave #4133<br />
					Walnut, CA 91789
				</p>
			</div>
		</div>
	</div>
</section>

<Footer />
