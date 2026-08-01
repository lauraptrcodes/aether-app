<script>
    import LikeButton from "./LikeButton.svelte";

    export let artist;
    export let title;
    export let isCurrent = false;
    //sonst finisched playing = false & dispatch dass track neu eingeordnet werden soll?
</script>

<div class="p-2">
    <div class="w-full flex">
        <p
            class="transition-all duration-500
        {isCurrent ? 'text-aether-salmon' : ''}"
        >
            {title} - {artist}
        </p>
        <LikeButton></LikeButton>
    </div>
</div>
