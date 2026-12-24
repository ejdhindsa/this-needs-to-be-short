<script setup lang="ts">
import { onUnmounted, ref, useTemplateRef } from "vue";
import { Palette } from "@lucide/vue";
import {
  getPalette,
  palettes,
  setPalette,
  subscribe,
  type PaletteName,
} from "@unwreck/core/theme";

const currentPalette = ref(getPalette());
const button = useTemplateRef("button");
const menu = useTemplateRef("menu");

onUnmounted(
  subscribe((_theme, palette) => {
    currentPalette.value = palette;
  }),
);

const selectPalette = (palette: PaletteName) => {
  if (document.startViewTransition) {
    document.startViewTransition(() => setPalette(palette));
  } else {
    setPalette(palette);
  }
};

const alignMenu = () => {
  if (!button.value || !menu.value) return;

  const { bottom, right } = button.value.getBoundingClientRect();
  menu.value.style.top = `${bottom + 8}px`;
  menu.value.style.right = `${document.documentElement.clientWidth - right}px`;
};
</script>

<template>
  <button
    ref="button"
    class="paletteButton"
    type="button"
    popovertarget="palette-menu"
    aria-label="Choose color theme"
  >
    <Palette :size="18" :stroke-width="2" />
  </button>

  <div id="palette-menu" ref="menu" popover class="paletteMenu" @beforetoggle="alignMenu">
    <fieldset>
      <legend>Theme</legend>
      <label v-for="palette in palettes" :key="palette.name">
        <input
          type="radio"
          name="palette"
          :value="palette.name"
          :checked="currentPalette === palette.name"
          @change="selectPalette(palette.name)"
        />
        <span class="swatches" aria-hidden="true">
          <span :style="{ backgroundColor: palette.brand.light }" />
          <span :style="{ backgroundColor: palette.brand.dark }" />
        </span>
        <span>
          {{ palette.light }}
          <small>{{ palette.dark }} in dark mode</small>
        </span>
      </label>
    </fieldset>
  </div>
</template>

<style lang="scss" scoped>
.paletteButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background-color: var(--uw-bg-subtle);
  color: var(--uw-fg-default);
  border: 1px solid var(--uw-border-subtle);
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: var(--uw-bg-surface-hover);
    color: var(--uw-fg-heading);
  }

  &:focus-visible {
    outline: 2px solid var(--uw-focus-ring);
    outline-offset: 2px;
  }
}

.paletteMenu {
  position: fixed;
  inset: auto;
  width: 15rem;
  padding: var(--uw-space-2);
  border: 1px solid var(--uw-border-default);
  border-radius: var(--uw-radius-md);
  background-color: var(--uw-bg-overlay);
  color: var(--uw-fg-default);
  box-shadow: var(--uw-shadow-lg);
}

fieldset {
  margin: 0;
  padding: 0;
  border: 0;
}

legend {
  padding: var(--uw-space-1) var(--uw-space-3) var(--uw-space-2);
  color: var(--uw-fg-muted);
  font-size: var(--uw-font-size-sm);
}

label {
  display: flex;
  align-items: center;
  gap: var(--uw-space-3);
  padding: var(--uw-space-2) var(--uw-space-3);
  border-radius: var(--uw-radius-sm);
  font-size: var(--uw-font-size-sm);
  line-height: var(--uw-line-height-snug);
  cursor: pointer;

  &:hover,
  &:has(:checked) {
    background-color: var(--uw-bg-surface-hover);
  }

  &:has(:focus-visible) {
    outline: 2px solid var(--uw-focus-ring);
  }
}

input {
  position: absolute;
  opacity: 0;
}

small {
  display: block;
  font-size: var(--uw-font-size-xs);
}

.swatches {
  display: flex;

  span {
    width: 1rem;
    height: 1rem;
    border: 1px solid var(--uw-border-control);
    border-radius: var(--uw-radius-full);

    + span {
      margin-left: -0.375rem;
    }
  }
}
</style>
