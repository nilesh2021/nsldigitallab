import YoutubeSeoArticleLayout from "../../../components/blog/YoutubeSeoArticleLayout";
import InlineArticleLink from "../../../components/blog/InlineArticleLink";

const SLUG = "figma-auto-layout-shortcut";

export default function FigmaAutoLayoutShortcutPage() {
  return (
    <YoutubeSeoArticleLayout
      slug={SLUG}
      seo={{
        title: "Figma Auto Layout Shortcut for Beginners",
        description:
          "Figma Auto Layout shortcut Shift + A: space buttons evenly, change gap in one place, and build cleaner UI frames as a beginner.",
        keywords:
          "Figma auto layout shortcut, Figma Shift A, Figma auto layout for beginners, Figma gap padding, UI UX Figma tips",
        canonical: `/blog/ui-ux/${SLUG}`,
      }}
      categoryLabel="UI/UX"
      badge="Figma tip"
      h1Lead="Figma Auto Layout Shortcut"
      h1Accent="Shift + A for Cleaner UI Spacing"
      intro="If you still drag every button into place by eye, Figma Auto Layout will save you time. Select the layers, press Shift + A, and Figma stacks them with even spacing. This beginner guide shows what the shortcut does, how to change gap and padding, and a small card exercise you can finish today."
      image="https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop"
      imageAlt="Designer working on interface layouts on a laptop"
      readTime="11 min read"
      updated="January 2027"
      datePublished="2027-01-01"
      dateModified="2027-01-01"
      videos={[
        {
          id: "M1RftzOPWF8",
          title: "Figma Auto Layout Shortcut (Shift + A) Saves Hours",
          isShort: true,
        },
        {
          id: "6sjHt4Vq7BI",
          title: "UI/UX Design for Beginners: Full Roadmap for 2027",
          isShort: false,
        },
      ]}
      sections={[
        {
          id: "what-auto-layout-does",
          title: "What Auto Layout does in Figma",
          body: (
            <>
              <p>
                Auto Layout turns a group of layers into a frame that controls
                direction, spacing, and padding. When you add a new button, the
                frame grows. When you change the gap from 8 to 16, every item
                updates together. You stop nudging pixels one by one.
              </p>
              <p>
                This matters in real UI work. Navigation bars, form rows, cards,
                and chip lists all need even spacing. Recruiters also notice Auto
                Layout in junior portfolios because it shows you can build screens
                that survive content changes, not only pretty static pictures.
              </p>
              <p>
                Figma’s free Starter plan is enough to learn this. You do not need
                a paid seat to practise Shift + A on buttons, cards, and simple
                mobile screens. If you are new to the wider design path, the{" "}
                <InlineArticleLink to="/blog/ui-ux/how-to-become-a-ui-ux-designer">
                  UI/UX designer roadmap
                </InlineArticleLink>{" "}
                shows where Figma sits among research, wireframes, and portfolio
                work.
              </p>
            </>
          ),
        },
        {
          id: "shift-a",
          title: "How to use the Shift + A shortcut",
          body: (
            <>
              <p>
                Create three buttons or three rectangles. Select all of them. Press
                Shift + A. Figma wraps the selection in an Auto Layout frame. On
                Windows the same shortcut is Shift + A. If nothing happens, check
                that the layers are selected and that you are not typing inside a
                text box.
              </p>
              <p>
                After the shortcut, look at the right panel. You should see Auto
                Layout controls: direction (horizontal or vertical), gap between
                items, padding inside the frame, and alignment. Change the gap
                once. Watch every space update. That is the habit the shortcut is
                meant to build.
              </p>
              <p>
                You can also add Auto Layout from the right panel or the context
                menu, but Shift + A is the fastest path once the layers are
                selected. Use it on a row of icons, a stack of form fields, or a
                list of settings.
              </p>
              <p>
                To remove Auto Layout later, you can use the Auto Layout menu in
                the right panel. Beginners rarely need that. It is more useful to
                keep the frame and edit gap and padding.
              </p>
            </>
          ),
        },
        {
          id: "gap-padding-hug",
          title: "Gap, padding, hug, and fill in plain language",
          body: (
            <>
              <p>
                <strong className="text-white">Gap</strong> is the space between
                children. If three buttons have a gap of 12, you will see 12 pixels
                between each pair.
              </p>
              <p>
                <strong className="text-white">Padding</strong> is the space inside
                the frame, around the children. A button often uses more left and
                right padding than top and bottom so the label can breathe.
              </p>
              <p>
                <strong className="text-white">Hug contents</strong> means the frame
                shrinks or grows to fit what is inside. A tag chip should usually
                hug its text.
              </p>
              <p>
                <strong className="text-white">Fill container</strong> means the
                child stretches to the parent’s width or height. A full-width
                mobile button often fills the card.
              </p>
              <p>
                A common beginner mix-up is using gap when you meant padding. If
                items are too close to the edge of a card, increase padding. If
                items are too close to each other, increase gap. Say those two
                words out loud while you edit so the difference sticks.
              </p>
              <p>
                For a printable reminder of these controls, download the{" "}
                <InlineArticleLink to="/resources/figma-auto-layout-cheat-sheet">
                  Figma Auto Layout cheat sheet
                </InlineArticleLink>
                . For more keys, keep the{" "}
                <InlineArticleLink to="/resources/figma-shortcuts-cheat-sheet">
                  Figma shortcuts cheat sheet
                </InlineArticleLink>{" "}
                nearby.
              </p>
            </>
          ),
        },
        {
          id: "card-exercise",
          title: "A 15-minute product card exercise",
          body: (
            <>
              <p>
                Build one card. Draw a frame for the card. Add an image rectangle,
                a title, a short description, and a button. Select the title,
                description, and button, then press Shift + A. Set the direction to
                vertical. Set the gap to 8 or 12. Add padding so the text does not
                touch the card edge.
              </p>
              <p>
                Duplicate the card. Change the title to a longer sentence. If Auto
                Layout is set up well, the card grows and the button stays aligned.
                If the button jumps or the text overflows, check hug and fill.
              </p>
              <p>
                Next, nest Auto Layout. Put the price and a small “Add” button in a
                horizontal Auto Layout row. Place that row inside the vertical card
                stack. Nesting is how real product cards stay tidy when content
                changes.
              </p>
              <p>
                Finish by checking contrast and type. Use one font family, keep
                body text dark enough to read, and stay close to an 8-pixel spacing
                rhythm: 8, 16, 24, 32. Those habits sit next to Auto Layout in a
                clean UI. Review the{" "}
                <InlineArticleLink to="/blog/ui-ux/ui-ux-design-principles">
                  UI/UX design principles
                </InlineArticleLink>{" "}
                if a screen still feels messy after the spacing is even.
              </p>
            </>
          ),
        },
        {
          id: "common-mistakes",
          title: "Common Auto Layout mistakes beginners make",
          body: (
            <>
              <p>
                The first mistake is applying Auto Layout to a messy selection that
                includes hidden layers or a stray rectangle. Clean the selection
                first. The second mistake is leaving every child on fixed size, so
                longer text overflows. Try hug for labels and fill for full-width
                buttons.
              </p>
              <p>
                The third mistake is using Auto Layout only on the last day of a
                project. Add it while you design. It is harder to repair a screen
                that was spaced by hand. The fourth mistake is ignoring alignment.
                A vertical stack can still look uneven if items are not aligned to
                the same edge.
              </p>
              <p>
                If you are preparing for a junior interview, practise a spoken
                answer: “Auto Layout lets me control direction, gap, and padding so
                the UI updates when content changes. I use Shift + A to apply it
                quickly.” Then show the card you built. Portfolio proof beats a
                memorised definition.
              </p>
              <p>
                When you are ready to plan a full page, use the{" "}
                <InlineArticleLink to="/resources/figma-website-wireframe-kit">
                  Figma website wireframe kit
                </InlineArticleLink>
                . More design downloads are on{" "}
                <InlineArticleLink to="/resources">the resources page</InlineArticleLink>
                . For the design process around these screens, read{" "}
                <InlineArticleLink to="/blog/ui-ux/ui-ux-design-process-explained">
                  the UI/UX design process explained
                </InlineArticleLink>
                .
              </p>
            </>
          ),
        },
      ]}
      checklistTitle="Figma Auto Layout checklist"
      checklist={[
        "Select the layers, then press Shift + A.",
        "Choose horizontal or vertical direction on purpose.",
        "Set gap for space between items and padding for space inside the frame.",
        "Use hug for chips and labels, fill for full-width buttons.",
        "Rebuild one product card and test a longer title.",
        "Nest a horizontal row inside a vertical card stack.",
        "Keep spacing on an 8-pixel rhythm where you can.",
      ]}
      faqs={[
        {
          question: "What is the Figma Auto Layout shortcut?",
          answer:
            "Select the layers and press Shift + A. Figma wraps them in an Auto Layout frame so you can control direction, gap, and padding in one place.",
        },
        {
          question: "Does Shift + A work on Windows and Mac?",
          answer:
            "Yes. Figma uses Shift + A for Auto Layout on both Windows and Mac. If it fails, make sure the layers are selected and you are not editing text.",
        },
        {
          question: "What is the difference between gap and padding?",
          answer:
            "Gap is the space between items inside the frame. Padding is the space between the items and the edge of the frame.",
        },
        {
          question: "Do I need a paid Figma plan to learn Auto Layout?",
          answer:
            "No. You can practise Auto Layout on Figma’s free Starter plan. Paid plans add team features, but the shortcut and core controls are available for beginners.",
        },
        {
          question: "Why do junior portfolios mention Auto Layout?",
          answer:
            "It shows you can build screens that stay aligned when text or buttons change. A small card exercise is enough proof if you can explain gap, padding, hug, and fill.",
        },
      ]}
    />
  );
}
