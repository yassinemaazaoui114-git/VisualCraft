import type { ComponentType } from 'react';
import * as C from './frontend/components';
import * as L from './frontend/layouts';
import * as M from './frontend/motion';
import * as E from './frontend/effects';
import * as T from './video/transitions';
import * as K from './video/camera';
import * as G from './video/motiongfx';
import * as D from './video/editing';
import * as X from './video/vfx';

export const demos: Record<string, ComponentType> = {
  buttons: C.Buttons,
  cards: C.Cards,
  'navigation-bars': C.NavigationBars,
  sidebars: C.Sidebars,
  'collapsible-sidebar': C.CollapsibleSidebar,
  modals: C.Modals,
  dialogs: C.Dialogs,
  accordions: C.Accordions,
  dropdowns: C.Dropdowns,
  tooltips: C.Tooltips,
  tabs: C.Tabs,
  carousels: C.Carousels,
  sliders: C.Sliders,
  forms: C.Forms,
  'command-palettes': C.CommandPalettes,

  'bento-grid': L.BentoGrid,
  'masonry-grid': L.MasonryGrid,
  'split-screen': L.SplitScreen,
  'asymmetric-layout': L.AsymmetricLayout,
  'dashboard-layout': L.DashboardLayout,
  'full-screen-hero': L.FullScreenHero,
  'sticky-sections': L.StickySections,
  'overlapping-layouts': L.OverlappingLayouts,

  'fade-in-out': M.FadeInOut,
  'slide-in': M.SlideIn,
  'scale-animation': M.ScaleAnimation,
  'stagger-animation': M.StaggerAnimation,
  'hover-effects': M.HoverEffects,
  'scroll-triggered-animation': M.ScrollTriggeredAnimation,
  'parallax-scrolling': M.ParallaxScrolling,
  'magnetic-buttons': M.MagneticButtons,
  'cursor-following': M.CursorFollowing,
  'text-reveal': M.TextReveal,
  'page-transitions': M.PageTransitions,
  morphing: M.Morphing,
  'spring-animation': M.SpringAnimation,

  glassmorphism: E.Glassmorphism,
  neumorphism: E.Neumorphism,
  'background-blur': E.BackgroundBlur,
  'gradient-mesh': E.GradientMesh,
  'noise-texture': E.NoiseTexture,
  'grain-effect': E.GrainEffect,
  'glow-effect': E.GlowEffect,
  'blend-modes': E.BlendModes,
  'image-masking': E.ImageMasking,

  cut: T.Cut,
  'jump-cut': T.JumpCut,
  'match-cut': T.MatchCut,
  'cross-dissolve': T.CrossDissolve,
  'fade-to-black': T.FadeToBlack,
  'whip-pan': T.WhipPan,
  'zoom-transition': T.ZoomTransition,
  'mask-transition': T.MaskTransition,
  'glitch-transition': T.GlitchTransition,
  'luma-fade': T.LumaFade,

  'dolly-in-out': K.DollyInOut,
  pan: K.Pan,
  tilt: K.Tilt,
  'tracking-shot': K.TrackingShot,
  'orbit-shot': K.OrbitShot,
  'crane-shot': K.CraneShot,
  handheld: K.Handheld,
  'push-in-pull-out': K.PushInPullOut,
  'dutch-angle': K.DutchAngle,

  'kinetic-typography': G.KineticTypography,
  'video-text-reveal': G.VideoTextReveal,
  'motion-tracking': G.MotionTracking,
  'shape-morphing': G.ShapeMorphing,
  'logo-animation': G.LogoAnimation,
  'lower-thirds': G.LowerThirds,
  'animated-callouts': G.AnimatedCallouts,

  'j-cut': D.JCut,
  'l-cut': D.LCut,
  'speed-ramp': D.SpeedRamp,
  'slow-motion': D.SlowMotion,
  'match-on-action': D.MatchOnAction,
  montage: D.Montage,
  'cross-cutting': D.CrossCutting,
  'freeze-frame': D.FreezeFrame,
  'time-remapping': D.TimeRemapping,

  'motion-blur': X.MotionBlur,
  glitch: X.Glitch,
  'chromatic-aberration': X.ChromaticAberration,
  'film-grain': X.FilmGrain,
  'light-leaks': X.LightLeaks,
  masking: X.Masking,
  rotoscoping: X.Rotoscoping,
  'split-screen-video': X.SplitScreenVideo,
};
