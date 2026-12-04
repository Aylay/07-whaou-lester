<script lang="ts">
	import { validationService } from '$lib/services/validation.service';

	let {
		name,
		value = $bindable(null),
		error = '',
		accept = 'image/jpeg,image/jpg,image/png,application/pdf',
		disabled = false,
		buttonText = 'Parcourir',
		placeholder = "Télécharger la preuve d'achat"
	}: {
		name: string;
		value?: File | null;
		error?: string;
		accept?: string;
		disabled?: boolean;
		buttonText?: string;
		placeholder?: string;
	} = $props();

	let fileInput: HTMLInputElement;
	let localError = $state('');

	const handleFileSelect = (file: File | null) => {
		if (!file) {
			value = null;
			localError = '';
			return;
		}

		// Vérification du type de fichier
		const acceptedTypes = accept.split(',').map((type) => type.trim());
		if (!acceptedTypes.includes(file.type)) {
			localError = 'Format de fichier non accepté. Formats acceptés : JPG, PNG, PDF';
			value = null;
			return;
		}

		// Vérification de la taille : 10 Mo pour une image (réduite avant l'envoi), 4 Mo pour un PDF
		if (!validationService.isValidFileSize(file)) {
			localError =
				file.type === 'application/pdf'
					? 'Le PDF ne doit pas dépasser 4 Mo'
					: "L'image ne doit pas dépasser 10 Mo";
			value = null;
			return;
		}

		localError = '';
		value = file;
	};

	const handleChange = (event: Event) => {
		const target = event.target as HTMLInputElement;
		const file = target.files?.[0] || null;
		handleFileSelect(file);
	};

	const handleClick = () => {
		fileInput?.click();
	};

	const handleRemove = () => {
		value = null;
		localError = '';
		if (fileInput) {
			fileInput.value = '';
		}
	};

	const hasFile = $derived(!!value);
</script>

<div>
	<div
		class="relative flex items-center gap-0 overflow-hidden rounded-[1.4rem] border-2 bg-white transition-all {error ||
		localError
			? 'border-red'
			: 'border-white'}"
	>
		<input
			bind:this={fileInput}
			type="file"
			id={name}
			{name}
			{accept}
			{disabled}
			class="sr-only"
			onchange={handleChange}
		/>

		<div
			class="flex-1 cursor-pointer py-3 pr-2 pl-4 text-left text-p"
			onclick={handleClick}
			role="button"
			tabindex="0"
			onkeydown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					handleClick();
				}
			}}
		>
			{#if hasFile}
				<span class="font-extrabold text-pink"
					>{value?.name && value?.name.length > 22
						? value?.name.substring(0, 22) + '...'
						: value?.name}</span
				>
			{:else}
				<span class="font-semibold text-brown">{placeholder}</span>
			{/if}
		</div>

		{#if hasFile}
			<button
				type="button"
				class="relative flex h-full cursor-pointer items-center px-4 py-2 text-p text-pink before:absolute before:inset-y-0 before:left-0 before:h-full before:w-px before:bg-greyperle"
				onclick={handleRemove}
				{disabled}
			>
				Supprimer
			</button>
		{:else}
			<button
				type="button"
				class="relative flex h-full cursor-pointer items-center px-4 py-2 text-p text-pink before:absolute before:inset-y-0 before:left-0 before:h-full before:w-px before:bg-greyperle"
				onclick={handleClick}
				{disabled}
			>
				{buttonText}
			</button>
		{/if}
	</div>

	{#if localError || error}
		<p class="mt-1 text-left text-mention text-red">{localError || error}</p>
	{/if}
</div>
